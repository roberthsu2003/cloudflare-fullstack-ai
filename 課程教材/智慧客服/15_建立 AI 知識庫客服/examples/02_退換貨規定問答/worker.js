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
            <title>退換貨規定問答</title>
            <h1>退換貨規定問答</h1>
            <form method="post">
              <label
                >管理密碼<input
                  type="password"
                  name="password"
                  required /></label
              ><input name="x" required maxlength="200" /><button>送出</button
              ><button name="build">建立索引</button>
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
    if (!x || x.length > 80) return reply('請輸入短問題', 400)
    const source = '退貨須保留包裝'
    const vector = (
      await e.AI.run('@cf/baai/bge-m3', {
        text: [f.has('build') ? source : x],
      })
    ).data[0]
    if (f.has('build'))
      return reply(await e.INDEX.upsert([{ id: '1', values: vector }]))
    const hit = (await e.INDEX.query(vector, { topK: 1 })).matches[0]
    return reply(
      hit?.score > 0.45 && x.includes('退貨')
        ? source + '｜來源：手冊第 1 條'
        : '查無資料',
    )
  },
}
