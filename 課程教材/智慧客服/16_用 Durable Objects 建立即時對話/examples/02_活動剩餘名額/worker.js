import { DurableObject } from 'cloudflare:workers'
export class Room extends DurableObject {
  async fetch(request) {
    if (request.headers.get('Upgrade') === 'websocket') {
      const [client, server] = Object.values(new WebSocketPair())
      this.ctx.acceptWebSocket(server)
      server.send(String((await this.ctx.storage.get('n')) ?? 10))
      return new Response(null, { status: 101, webSocket: client })
    }
    const n = Math.max(0, ((await this.ctx.storage.get('n')) ?? 10) + -1)
    await this.ctx.storage.put('n', n)
    // 每次更新都通知正在觀看的分頁
    for (const client of this.ctx.getWebSockets()) client.send(String(n))
    return reply(n)
  }
}
// 將操作結果以純文字傳回
const reply = (x, status = 200) => new Response(JSON.stringify(x), { status })
export default {
  async fetch(r, e) {
    const { pathname: path, origin } = new URL(r.url)

    if (
      r.headers.get('Upgrade') === 'websocket' &&
      r.headers.get('Origin') === origin
    )
      return e.ROOM.getByName('demo').fetch(r)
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
            <title>活動剩餘名額</title>
            <h1>活動剩餘名額</h1>
            <form method="post">
              <label
                >管理密碼<input
                  type="password"
                  name="password"
                  required /></label
              ><button>更新</button>
            </form>
            <pre id="out"></pre>
            <script>
              const out = document.querySelector('pre')
              const feed = new WebSocket(
                (location.protocol === 'https:' ? 'wss://' : 'ws://') +
                  location.host +
                  '/live',
              )
              feed.onmessage = (event) => (out.textContent = event.data)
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
    return e.ROOM.getByName('demo').fetch('https://counter/', {
      method: 'POST',
    })
  },
}
