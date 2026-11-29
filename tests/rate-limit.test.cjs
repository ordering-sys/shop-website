const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

function load(file) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  })
  const loaded = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(name => { throw new Error('Unexpected import: ' + name) }, loaded, loaded.exports)
  return loaded.exports
}

const { createRateLimiter, clientIp } = load('lib/rate-limit.ts')

test('blocks a key after the limit and resets after the window', () => {
  const hit = createRateLimiter(3, 60_000)
  const t0 = 1_000_000
  assert.equal(hit('a', t0).ok, true)
  assert.equal(hit('a', t0 + 1).ok, true)
  assert.equal(hit('a', t0 + 2).ok, true)
  const blocked = hit('a', t0 + 30_000)
  assert.equal(blocked.ok, false)
  assert.equal(blocked.retryAfter, 30)
  assert.equal(hit('b', t0 + 30_000).ok, true, 'other visitors are unaffected')
  assert.equal(hit('a', t0 + 60_000).ok, true, 'a new window starts fresh')
})

test('client IP prefers proxy-set headers and is bounded', () => {
  assert.equal(clientIp(new Headers({ 'cf-connecting-ip': '1.1.1.1', 'x-forwarded-for': '9.9.9.9' })), '1.1.1.1')
  assert.equal(clientIp(new Headers({ 'x-forwarded-for': ' 2.2.2.2 , 10.0.0.1' })), '2.2.2.2')
  assert.equal(clientIp(new Headers()), 'unknown')
  assert.equal(clientIp(new Headers({ 'x-real-ip': 'x'.repeat(200) })).length, 64)
})
