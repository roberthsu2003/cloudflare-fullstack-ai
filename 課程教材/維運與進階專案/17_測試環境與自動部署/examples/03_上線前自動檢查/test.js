// 發布前核對必要文案
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
assert.ok(readFileSync('worker.js', 'utf8').includes('核對通過才上線'))
