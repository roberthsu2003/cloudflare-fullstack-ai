import assert from 'node:assert/strict'
// 在發布前比對兩個環境
import { readFileSync } from 'node:fs'
const c = JSON.parse(readFileSync('wrangler.jsonc'))
for (const key of [
  'name',
  'd1_databases',
  'kv_namespaces',
  'r2_buckets',
  'queues',
  'vectorize',
  'workflows',
]) {
  assert.notDeepEqual(c[key], c.env.staging[key], key + ' 未隔離')
}
assert.notEqual(c.vars.AUD, c.env.staging.vars.AUD)

const stage = c.env.staging
assert.notEqual(
  c.d1_databases[0].database_id,
  stage.d1_databases[0].database_id,
)
assert.notEqual(c.vars.SITE_KEY, stage.vars.SITE_KEY)
assert.notEqual(c.vars.GATEWAY, stage.vars.GATEWAY)
assert.equal(stage.triggers?.crons?.length ?? 0, 0)
assert.equal(stage.send_email, undefined)
