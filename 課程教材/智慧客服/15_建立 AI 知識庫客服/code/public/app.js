// 只把回應當文字顯示
const el = (id) => document.getElementById(id)
async function read(path, init) {
  const r = await fetch(path, init)
  if (!r.ok) throw Error('請檢查欄位、權限與服務設定 ' + r.status)
  return r.json()
}
function show(x) {
  el('out').textContent = JSON.stringify(x, null, 2)
}
async function products(q = '') {
  const list = el('list')
  list.replaceChildren()
  const rows = await read('/api/products?' + q)
  if (!rows.length) list.textContent = '查無產品'
  for (const item of rows) {
    const card = document.createElement('article')
    card.textContent = [item.name, item.roast, item.price + ' 元'].join('｜')
    const img = document.createElement('img')
    img.alt = item.name
    img.onerror = () => img.remove()
    img.src = '/api/file/' + item.id
    card.prepend(img)
    list.append(card)
  }
}
if (el('list')) products().catch((e) => show(e.message))
if (el('search'))
  el('search').onsubmit = (e) => {
    e.preventDefault()
    products(new URLSearchParams(new FormData(e.target))).catch((e) =>
      show(e.message),
    )
  }
let nonce = crypto.randomUUID()
if (el('challenge'))
  window.addEventListener('load', async () => {
    const sitekey = await read('/api/site')
    window.turnstile?.render('#challenge', { sitekey })
  })
for (const f of document.querySelectorAll('[data-path]'))
  f.onsubmit = async (e) => {
    e.preventDefault()
    const btn = f.querySelector('button')
    btn.disabled = true
    try {
      const body = new FormData(f)
      body.set('nonce', nonce)
      const result = await read(f.dataset.path, { method: 'POST', body })
      show(result)
      el('out').scrollIntoView({ block: 'nearest' })
      f.reset()
      nonce = crypto.randomUUID()
    } catch (e) {
      show(e.message)
    } finally {
      btn.disabled = false
      if (f.querySelector('#challenge')) window.turnstile?.reset()
    }
  }
if (el('news'))
  read('/api/news').then((x) => (el('news').textContent = x || '尚無公告'))
