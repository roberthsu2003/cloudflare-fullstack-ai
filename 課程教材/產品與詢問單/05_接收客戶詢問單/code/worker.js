// 所有資料回應都禁止共用快取
const json = (v, status = 200, headers = {}) =>
  Response.json(v, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  })
const fail = (s = 400) => json('無法處理', s)
export default {
  async fetch(r, e) {
    try {
      const url = new URL(r.url),
        p = url.pathname
      if (!p.startsWith('/api/')) return e.ASSETS.fetch(r)
      const q = url.searchParams
      const db = (sql, ...args) => e.DB.prepare(sql).bind(...args)
      const rows = async (sql, ...args) =>
        (await db(sql, ...args).all()).results
      if (p === '/api/products')
        return json(
          await rows(
            "SELECT * FROM products WHERE active=1 AND instr(name,?)>0 AND (?='' OR roast=?)",
            q.get('q') || '',
            q.get('roast') || '',
            q.get('roast') || '',
          ),
        )
      if (p === '/api/site') return json(e.SITE_KEY)
      const post = r.method === 'POST'
      if (post && r.headers.get('Origin') !== url.origin) return fail(403)
      const f = post ? await r.formData() : new FormData()
      const field = (k) => String(f.get(k) || '').trim()
      const id = Number(field('id'))
      if (p === '/api/request' && post) {
        const email = field('email'),
          message = field('message'),
          nonce = field('nonce')
        if (
          !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
          email.length > 254 ||
          !message ||
          message.length > 500 ||
          !/^[a-f0-9-]{36}$/.test(nonce)
        )
          return fail()
        const check = await fetch(
          'https://challenges.cloudflare.com/turnstile/v0/siteverify',
          {
            method: 'POST',
            body: new URLSearchParams({
              secret: e.TURNSTILE_SECRET,
              response: field('cf-turnstile-response'),
            }),
          },
        )
        const result = await check.json()
        if (!result.success || result.hostname !== url.hostname)
          return fail(403)
        await db(
          'INSERT OR IGNORE INTO requests(nonce,email,message,created) VALUES(?,?,?,unixepoch())',
          nonce,
          email,
          message,
        ).run()
        const record = await db(
          'SELECT id FROM requests WHERE nonce=?',
          nonce,
        ).first()
        return json(record)
      }
      return fail(404)
    } catch (error) {
      console.error('服務異常', error.name)
      return fail(503)
    }
  },
}
