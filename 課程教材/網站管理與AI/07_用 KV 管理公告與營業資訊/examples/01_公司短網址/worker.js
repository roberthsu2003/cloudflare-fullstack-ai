// 將操作結果以純文字傳回
const reply = (x, status = 200) => new Response(JSON.stringify(x), { status })
export default {
  async fetch(r, e) {
    const { pathname: path, origin } = new URL(r.url)
    if (path === '/go') {
      const dest = await e.INFO.get('setting')
      return dest ? Response.redirect(dest) : reply('尚未設定')
    }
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
            <title>公司短網址</title>
            <h1>公司短網址</h1>
            <form method="post">
              <label
                >管理密碼<input
                  type="password"
                  name="password"
                  required /></label
              ><input name="x" required maxlength="200" /><button>
                送出
              </button>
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
    if (!e.ADMIN_PASSWORD || f.get('password') !== e.ADMIN_PASSWORD)
      return reply('拒絕', 403)
    if (!/^https:\/\//.test(x)) return reply('只接受 HTTPS', 400)
    if (x) await e.INFO.put('setting', x)
    return reply(await e.INFO.get('setting'))
  },
}
