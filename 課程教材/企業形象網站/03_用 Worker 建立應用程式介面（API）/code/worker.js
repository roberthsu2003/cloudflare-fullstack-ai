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
      if (p === '/api/products')
        return json([
          { id: 1, name: '晨光', roast: '淺焙', price: 350 },
          { id: 2, name: '暮色', roast: '深焙', price: 400 },
        ])
      return fail(404)
    } catch (error) {
      console.error('服務異常', error.name)
      return fail(503)
    }
  },
}
