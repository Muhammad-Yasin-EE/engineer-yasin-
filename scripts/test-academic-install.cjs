const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const sharp = require('sharp')

async function main() {
  const manifest = JSON.parse(fs.readFileSync('public/learning-app.webmanifest', 'utf8'))
  assert.equal(manifest.id, '/learn')
  assert.equal(manifest.start_url, '/learn')
  assert.equal(manifest.scope, '/learn')
  assert.equal(manifest.display, 'standalone')
  for (const size of [192, 512]) {
    const icon = manifest.icons.find(icon => icon.sizes === `${size}x${size}`)
    assert.ok(icon)
    const dimensions = await sharp(`public${icon.src}`).metadata()
    assert.equal(dimensions.width, size)
    assert.equal(dimensions.height, size)
  }
  const page = fs.readFileSync('app/learn/page.tsx', 'utf8')
  assert.ok(page.indexOf('<LearningInstall/>') < page.indexOf('<StudyDesk '))
  assert.equal((page.match(/<LearningInstall\/>/g) || []).length, 1)

  const events = new Map()
  let failNetwork = false
  const origin = 'https://example.test'
  vm.runInNewContext(fs.readFileSync('public/learning-sw.js', 'utf8'), {
    URL,
    self: { location: { origin }, addEventListener: (name, callback) => events.set(name, callback) },
    fetch: async () => { if (failNetwork) throw new Error('offline'); return 'online' },
    caches: { match: async path => { assert.equal(path, '/learning-offline.html'); return 'offline notice' } },
  })
  const runFetch = (url, method = 'GET', mode = 'navigate') => {
    let response
    events.get('fetch')({ request: { url, method, mode }, respondWith: result => { response = result } })
    return response
  }
  assert.equal(await runFetch(`${origin}/learn`), 'online')
  assert.equal(await runFetch(`${origin}/learn/weekly-study-plan`), 'online')
  failNetwork = true
  assert.equal(await runFetch(`${origin}/learn`), 'offline notice')
  for (const url of ['/','/learning-admin','/account','/api','/admin','/ebooks']) {
    assert.equal(runFetch(origin + url), undefined)
  }
  assert.equal(runFetch('https://other.example/learn'), undefined)
  assert.equal(runFetch(`${origin}/learn`, 'POST'), undefined)
  assert.equal(runFetch(`${origin}/learn`, 'GET', 'cors'), undefined)
  console.log('PASS: academic launch and scope, app icons, prominent install button, worker only handles academic navigations and serves a generic offline notice.')
}
main().catch(error => { console.error(error); process.exitCode = 1 })
