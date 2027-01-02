const assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript')
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file)
const {ISSB_PLANS,getIssbPlan}=require('../lib/issb/plans.ts')
const {PREMIUM_PACKS}=require('../lib/issb/premium-content.ts')
const {evaluateBatch}=require('../lib/ai/practice-engine.ts')
assert.equal(ISSB_PLANS.length,6)
assert.deepEqual(ISSB_PLANS.map(p=>p.price),[550,1600,2500,3500,2000,7500])
assert.deepEqual(ISSB_PLANS.map(p=>p.days),[7,30,null,null,null,null])
assert.equal(new Set(ISSB_PLANS.map(p=>p.id)).size,6)
assert.equal(new Set(PREMIUM_PACKS.map(p=>p.id)).size,PREMIUM_PACKS.length)
assert.equal(new Set(PREMIUM_PACKS.map(p=>p.kind)).size,14)
for(const p of ISSB_PLANS){assert.equal(getIssbPlan(p.id),p);assert.equal(getIssbPlan(p.code),p);assert.ok(PREMIUM_PACKS.some(x=>p.scopes.includes(x.scope)))}
let n=0
for(const p of PREMIUM_PACKS){
 assert.ok(p.prompts.length>=2&&p.seconds>=120)
 for(const [lang,answer] of [['en','First I listen to the team, verify the facts, and explain a practical plan because everyone needs clarity. Finally I review the result.'],['ur','پہلے میں ٹیم سے مشورہ کروں گا پھر شواہد کی جانچ اور عملی منصوبہ بناؤں گا تاکہ سب کو مدد ملے آخر میں نتیجہ کا جائزہ لوں گا۔'],['roman','Pehle main team se mashwara karunga phir saboot check karunga taake sab ko madad mile aur akhir mein nateeja ka jaiza lunga.']]){
   const {report,reports}=evaluateBatch(p.kind,p.prompts,p.prompts.map(()=>answer),lang)
   assert.equal(report.attempted,p.prompts.length);assert.ok(report.score>=0&&report.score<=10)
   assert.ok(report.criteria.length&&reports.length===p.prompts.length)
   assert.ok(JSON.stringify({report,reports,title:p.title,lang}).length<30000)
   assert.equal(evaluateBatch(p.kind,p.prompts,p.prompts.map(()=>''),lang).report.attempted,0);n++
 }
}
console.log('PASS: 6 plans; '+PREMIUM_PACKS.length+' original packs; 14 practice types; '+n+' multilingual evaluation checks.')
