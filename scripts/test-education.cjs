const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const filename = require('node:path').resolve(__dirname, '../lib/data/ebookResources.ts')
const source = fs.readFileSync(filename, 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const library = { exports: {} }
new Function('exports', 'module', js)(library.exports, library)
const { ebookResources, ebookSubjects, filterEbookResources } = library.exports

assert.ok(ebookResources.length >= 12)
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

function readData(name) {
  const path = require('node:path').resolve(__dirname, '../lib/data/' + name + '.ts')
  const js = ts.transpileModule(fs.readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
  const module = { exports: {} }
  new Function('exports', 'module', js)(module.exports, module)
  return module.exports
}
const { studySubjects, studyQuestions } = readData('generalStudyPractice')
assert.equal(studySubjects.length, 4)
const prompts = new Set()
for (const subject of studySubjects) {
  assert.equal(studyQuestions[subject].length, 25)
  for (const question of studyQuestions[subject]) {
    assert.ok(!prompts.has(question.prompt))
    prompts.add(question.prompt)
    assert.equal(new Set(question.options).size, 4)
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4)
    assert.ok(question.explanation.length > 10)
  }
}
const { pakistaniUniversities, pakistaniMinorityScholarships, internationalScholarships, hecSpecialSchemes } = readData('scholarshipData')
assert.ok(pakistaniUniversities.length >= 6)
assert.equal(new Set(pakistaniUniversities.map(item => item.id)).size, pakistaniUniversities.length)
assert.ok(pakistaniMinorityScholarships.length > 0)
for (const item of [...pakistaniUniversities, ...pakistaniMinorityScholarships, ...internationalScholarships, ...hecSpecialSchemes]) {
  assert.equal(new URL(item.applyUrl).protocol, 'https:')
}
assert.match(hecSpecialSchemes.find(item => item.id === 'hec-csc').closingDate, /5 Jan 2027/)
console.log('PASS: 100 unique original study questions, valid answers and explanations, national resources and verified China deadline')
