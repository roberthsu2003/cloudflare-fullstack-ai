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
