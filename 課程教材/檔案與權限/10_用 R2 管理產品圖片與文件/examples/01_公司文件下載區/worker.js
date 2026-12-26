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
            <title>公司文件下載區</title>
            <h1>公司文件下載區</h1>
            <form method="post">
              <label
                >管理密碼<input
                  type="password"
                  name="password"
                  required /></label
              ><input type="file" name="file" /><button>上傳</button
              ><button name="read">取回</button>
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
    if (f.has('read')) {
      const item = await e.FILES.get('demo')
      return item
        ? new Response(item.body, {
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': 'attachment',
            },
          })
        : reply('尚無檔案')
    }
    const file = f.get('file')
    if (!file || file.size > 2000000 || file.type !== 'application/pdf')
      return reply('檔案不符', 400)
    const head = new Uint8Array(await file.slice(0, 8).arrayBuffer())
    const valid =
      file.type === 'image/png'
        ? String(head) === '137,80,78,71,13,10,26,10'
        : String.fromCharCode(...head.slice(0, 5)) === '%PDF-'
    if (!valid) return reply('檔案內容與格式不符', 400)
    await e.FILES.put('demo', file.stream())
    return reply('已存檔')
  },
}
