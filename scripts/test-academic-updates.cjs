const assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript')
function load(path){
 const mod={exports:{}}
 const code=ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText
 new Function('exports','module','require',code)(mod.exports,mod,require);return mod.exports
}
const {readDesk,emptyDesk,validDate,daysUntil,deadlineLabel,toggleBookmark,localToday}=load('lib/cms/studyDesk.ts')
assert.deepEqual(readDesk(null),emptyDesk())
assert.deepEqual(readDesk(JSON.stringify({saved:['book:a'],tasks:[{id:'a',text:'Read chapter',done:false}],notes:'old data'})),{saved:['book:a'],tasks:[{id:'a',text:'Read chapter',done:false}],notes:'old data'})
for(const date of ['2026-02-30','2026-13-01','2026-1-01','hello','2026-04-31',null])assert.equal(validDate(date),false)
assert.equal(validDate('2028-02-29'),true)
assert.equal(daysUntil('2027-01-01','2026-12-27'),5)
assert.equal(daysUntil('2026-12-26','2026-12-27'),-1)
assert.equal(deadlineLabel('2026-12-27','2026-12-27'),'Due today')
assert.equal(deadlineLabel('2026-12-28','2026-12-27'),'Due tomorrow')
assert.equal(deadlineLabel('2027-01-03','2026-12-27'),'7 days left')
assert.equal(deadlineLabel(undefined,'2026-12-27'),'No deadline set')
assert.equal(localToday(new Date(2026,11,27)),'2026-12-27')
const raw={saved:['book:1','book:1','bad'],tasks:[{id:'t',text:'task',done:false,dueDate:'2027-01-02',extra:'ignored'},{id:'x',text:'bad date',done:false,dueDate:'2027-02-30'}],notes:'abc',scholarships:[{id:'hec-need',applied:false,deadline:'2027-02-01',extra:'ignored'},{id:'hec-need',applied:true},{id:'bad/id',applied:false},{id:'daad',applied:true,deadline:'oops'}]}
const val=readDesk(JSON.stringify(raw))
assert.deepEqual(val.tasks,[{id:'t',text:'task',done:false,dueDate:'2027-01-02'},{id:'x',text:'bad date',done:false}])
assert.deepEqual(val.scholarships,[{id:'hec-need',applied:false,deadline:'2027-02-01'},{id:'daad',applied:true}])
assert.deepEqual(toggleBookmark(val,'book:1').saved,[])
assert.deepEqual(toggleBookmark(val,'book:new').saved,['book:1','book:new'])
assert.deepEqual(toggleBookmark(val,'javascript:bad'),val)
const {starterGuides,learningPages}=load('lib/data/basicGuides.ts')
assert.equal(starterGuides.length,3)
assert.equal(new Set(starterGuides.map(g=>g.slug)).size,3)
const custom={...starterGuides[0],title:'Edited'}
assert.equal(learningPages([custom]).find(g=>g.slug===custom.slug).title,'Edited')
assert.equal(learningPages([custom]).length,3)
const {scholarshipSources}=load('lib/data/scholarshipSources.ts')
assert.equal(scholarshipSources.length,5)
assert.equal(new Set(scholarshipSources.map(s=>s.id)).size,5)
for(const s of scholarshipSources){assert.equal(new URL(s.url).protocol,'https:');assert.equal(validDate(s.checked),true)}
console.log('PASS: academic deadline dates, saved program and bookmark state, legacy compatibility, guide overrides and official source URLs')
