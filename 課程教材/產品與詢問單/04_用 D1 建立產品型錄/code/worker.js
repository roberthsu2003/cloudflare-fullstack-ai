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
      return fail(404)
    } catch (error) {
      console.error('服務異常', error.name)
      return fail(503)
    }
  },
}
