// 將操作結果以純文字傳回
const reply = (x, status = 200) => new Response(JSON.stringify(x), { status })
export default {
  async fetch(r, e) {
    const { pathname: path, origin } = new URL(r.url)

    if (r.method === 'GET')
      return new Response(
        /* HTML */ `<!doctype html>
          <html lang="zh-Hant">
            <meta charset="utf-8" /><meta
              name="viewport"
              content="width=device-width,initial-scale=1"
            />
            <style>
              body {
                max-width: 42rem;
                margin: 8vh auto;
                padding: 1rem;
                background: #f1f7f7;
                color: #123;
                font: 18px/1.7 system-ui;
              }
              input,
              button {
                padding: 0.5rem;
                font: inherit;
              }
              pre {
                white-space: pre-wrap;
              }
            </style>
            <title>滿意度問卷</title>
            <h1>滿意度問卷</h1>
            <form method="post">
              <div class="cf-turnstile" data-sitekey="${e.SITE_KEY}"></div>
              <input name="x" required maxlength="200" /><button>送出</button>
              <script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                async
                defer
              ></script>
            </form>
            <pre id="out"></pre>
            <script>
              const out = document.querySelector('pre')
              const form = document.querySelector('form')
              if (form)
                form.onsubmit = async (ev) => {
                  ev.preventDefault()
                  const r = await fetch('/', {
                    method: 'POST',
                    body: new FormData(form, ev.submitter),
                  })
                  if (r.headers.has('Content-Disposition')) {
                    const a = document.createElement('a')
                    a.href = URL.createObjectURL(await r.blob())
                    a.download = 'demo'
                    a.click()
                  } else out.textContent = await r.text()
                }
            </script>
          </html>`,
        { headers: { 'Content-Type': 'text/html;charset=utf-8' } },
      )
    if (r.method !== 'POST' || r.headers.get('Origin') !== origin)
      return reply('拒絕', 403)
    const f = await r.formData()
    const x = String(f.get('x') || '').trim()
    const check = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({
          secret: e.TURNSTILE_SECRET,
          response: f.get('cf-turnstile-response'),
        }),
      },
    )
    const verified = await check.json()
    if (!verified.success || verified.hostname !== new URL(r.url).hostname)
      return reply('驗證未通過', 403)
    if (!x || x.length > 100) return reply('請檢查內容', 400)
    await e.DB.prepare('INSERT OR IGNORE INTO items(value) VALUES(?)')
      .bind(x)
      .run()
    return reply('已收件')
  },
}
