const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const Module = require('node:module')
const root = path.resolve(__dirname, '..')
const originalResolve = Module._resolveFilename
Module._resolveFilename = function(request, parent, ...args) {
  return originalResolve.call(this, request.startsWith('@/') ? path.join(root, request.slice(2)) : request, parent, ...args)
}
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText,filename)
const {getGeneratedPracticeQuiz, scoreAnswers, generatedIdForQuizTitle, databaseTitlesForGeneratedId}=require('../lib/data/practiceQuiz.ts')
const {safeReturnPath}=require('../lib/data/safeReturnPath.ts')
let exams=0, questions=0, repeated=0, duplicateChoices=0
for(const course of ['pma-long-course','pn-cadet','gd-pilot']){
  for(const [type,count,mins] of [['verbal',84,30],['non-verbal',64,30],['academic',50,25]]) {
    for(let n=1;n<=(type==='academic'?25:20);n++){
      const id=`${course}-${type}-test-${n}`
      const q=getGeneratedPracticeQuiz(id)
      assert.equal(q.questions.length,count)
      assert.equal(q.limitMinutes,mins)
      assert.deepEqual(q,getGeneratedPracticeQuiz(id))
      const seen=new Set(), answers={}
      q.questions.forEach((item,i)=>{
        const opts=item.options||item.diagram?.optionFigures
        assert.ok(Array.isArray(opts)&&opts.length>=4)
        assert.ok(Number.isInteger(item.correct_option_index)&&item.correct_option_index>=0&&item.correct_option_index<opts.length)
        const sig=JSON.stringify([item.question_text,item.diagram?.problemFigures,item.diagram?.matrixGrid,[...opts].map(o=>JSON.stringify(o)).sort()])
        if(seen.has(sig))repeated++; seen.add(sig)
        if(new Set(opts.map(o=>JSON.stringify(o))).size!==opts.length)duplicateChoices++
        answers[i]=item.correct_option_index
        questions++
      })
      assert.equal(scoreAnswers(q.questions,answers),count)
      assert.equal(scoreAnswers(q.questions,{}),0)
      exams++
    }
  }
}
assert.equal(generatedIdForQuizTitle('pma-long-course Academic Test: 25'),'pma-long-course-academic-test-25')
assert.equal(generatedIdForQuizTitle('pn-cadet Verbal Intelligence Test: 1'),'pn-cadet-verbal-test-1')
assert.equal(generatedIdForQuizTitle('not a recognised quiz'),null)
assert.ok(databaseTitlesForGeneratedId('pn-cadet-verbal-test-1').includes('pn-cadet verbal Intelligence Test: 1'))
assert.equal(getGeneratedPracticeQuiz('missing'),null)
assert.equal(getGeneratedPracticeQuiz('pma-verbal-test-21'),null)
assert.equal(safeReturnPath('//example.com'),'/account')
assert.equal(safeReturnPath('/\\evil.com'),'/account')
assert.equal(safeReturnPath('https://example.com'),'/account')
assert.equal(safeReturnPath('/prep/quiz/test'),'/prep/quiz/test')
console.log(`PASS: ${exams} quizzes, ${questions} questions; scoring, answer index, timing limits, safe redirects.`)
assert.equal(repeated,0); assert.equal(duplicateChoices,0)
console.log(`Content audit: ${repeated} duplicate exercise signatures; ${duplicateChoices} duplicate option sets.`)
