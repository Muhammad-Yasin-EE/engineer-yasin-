const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const filename = require('node:path').resolve(__dirname, '../lib/data/ebookResources.ts')
const source = fs.readFileSync(filename, 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const library = { exports: {} }
new Function('exports', 'module', js)(library.exports, library)
const { ebookResources, ebookSubjects, filterEbookResources } = library.exports

assert.ok(ebookResources.length >= 8)
assert.equal(new Set(ebookResources.map(item => item.id)).size, ebookResources.length)
assert.equal(new Set(ebookResources.map(item => item.url)).size, ebookResources.length)
for (const item of ebookResources) {
  assert.equal(new URL(item.url).protocol, 'https:')
  assert.ok(ebookSubjects.includes(item.subject))
}
assert.equal(filterEbookResources('', 'All').length, ebookResources.length)
assert.equal(filterEbookResources('   ', 'All').length, ebookResources.length)
assert.equal(filterEbookResources('PYTHON', 'All')[0].id, 'python')
assert.equal(filterEbookResources(' electrical engineering ', 'Engineering')[0].id, 'eecs')
assert.equal(filterEbookResources('python', 'Science').length, 0)
assert.equal(filterEbookResources('missing-resource', 'All').length, 0)
assert.ok(filterEbookResources('', 'Science').every(item => item.subject === 'Science'))
console.log('PASS: education library uniqueness, HTTPS links, subjects, case-insensitive search, combined filters and empty results')
