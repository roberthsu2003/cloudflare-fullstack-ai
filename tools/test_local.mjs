// 以 Node.js 內建的記憶體資料庫測試 Worker，不讀取任何帳號或機密。
import { DatabaseSync } from 'node:sqlite'
import { globSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const origin = 'https://example.invalid'
function database(folder) {
  const db = new DatabaseSync(':memory:')
  for (const file of globSync(folder + '/migrations/*.sql').sort()) {
    db.exec(readFileSync(file, 'utf8'))
  }
  return {
    prepare(sql) {
      const stmt = db.prepare(sql)
      return {
        bind(...values) {
          return {
            first: () => stmt.get(...values),
            all: () => ({ results: stmt.all(...values) }),
            run: () => ({ meta: stmt.run(...values) }),
          }
        },
      }
    },
  }
}
for (const folder of globSync('課程教材/*/0[3-9]_*/code')) {
  const worker = (await import(pathToFileURL(resolve(folder, 'worker.js'))))
    .default
  const unit = Number(folder.split('/')[2].slice(0, 2))
  test('主線單元 ' + unit, async () => {
    const env = { DB: database(folder), INFO: new Map() }
    env.INFO.put = env.INFO.set
    let cookie = ''
    async function send(path, data) {
      const init = { headers: { Origin: origin, Cookie: cookie } }
      if (data) {
        init.method = 'POST'
        init.body = new URLSearchParams(data)
      }
      return worker.fetch(new Request(origin + '/api/' + path, init), env)
    }
    const products = async (q = '') => (await send('products' + q)).json()
    assert.equal((await products()).length, 2)
    if (unit < 4) return
    assert.deepEqual(
      (await products('?q=晨')).map((x) => x.name),
      ['晨光'],
    )
    assert.equal((await products('?q=晨&roast=深焙')).length, 0)
    if (unit < 5) return
    assert.equal((await send('request', { email: 'abc' })).status, 400)
    if (unit < 6) return
    assert.equal((await send('admin/list', {})).status, 403)
    // 只用測試程序臨時產生的值，不建立實體設定檔
    env.ADMIN_PASSWORD = crypto.randomUUID()
    const login = await send('login', { password: env.ADMIN_PASSWORD })
    assert.equal(login.status, 200)
    cookie = login.headers.get('set-cookie').split(';')[0]
    assert.equal((await send('admin/list', {})).status, 200)
    const item = { id: 2, name: '暮色', roast: '深焙', price: 400, active: '0' }
    assert.equal((await send('admin/product', item)).status, 200)
    assert.equal((await products()).length, 1)
    if (unit >= 7) {
      assert.equal(
        (await send('admin/news', { news: '盤點', hours: '9–17' })).status,
        200,
      )
      assert.match(await (await send('news')).json(), /盤點/)
    }
    if (unit >= 8) {
      env.AI = {
        run: async (_, input) => ({ response: input.messages[1].content }),
      }
      assert.match(
        (await (await send('admin/draft', { id: 1 })).json()).待審稿,
        /晨光/,
      )
    }
    await send('admin/logout', {})
    assert.equal((await send('admin/list', {})).status, 403)
  })
}
