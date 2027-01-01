const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
function loadData(file) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText
  const module = {exports:{}}
  new Function('exports','module',js)(module.exports,module)
  return module.exports
}
const {editorialGuides} = loadData('lib/data/editorialGuides.ts')
const {originalPractice,practiceTopics} = loadData('lib/data/originalPractice.ts')
assert.ok(editorialGuides.length >= 6)
assert.equal(new Set(editorialGuides.map(g=>g.slug)).size,editorialGuides.length)
for (const g of editorialGuides) {
  assert.ok(g.sections.length >= 5)
  assert.ok(g.summary.length >= 50)
  assert.ok(g.links.every(l=>l.href.startsWith('/')||l.href.startsWith('https://')))
}
assert.equal(new Set(originalPractice.map(q=>q.id)).size,originalPractice.length)
assert.equal(new Set(originalPractice.map(q=>q.prompt)).size,originalPractice.length)
for (const q of originalPractice) {
  assert.ok(practiceTopics.includes(q.topic))
  assert.equal(new Set(q.options).size,4)
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4)
  assert.ok(q.explanation.length>=15)
}
console.log('PASS: editorial guides, original practice data, unique IDs, options, answers and explanations.')
