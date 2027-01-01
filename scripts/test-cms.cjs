const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const ts=require('typescript')
const cache=new Map()
function load(file){
  file=path.resolve(file)
  if(cache.has(file))return cache.get(file).exports
  const mod={exports:{}};cache.set(file,mod)
  const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText
  new Function('exports','module','require',js)(mod.exports,mod,s=>s.startsWith('.')?load(path.resolve(path.dirname(file),s+'.ts')):require(s))
  return mod.exports
}
const {defaultSettings,defaultDocument,validateSettings,nextDocument,safeUrl}=load('lib/cms/model.ts')
const initial=defaultDocument()
assert.equal(initial.published,null)
assert.deepEqual(validateSettings(defaultSettings()),initial.draft)
const edit=structuredClone(initial.draft)
edit.brandName='Test branding'
edit.pages.push({id:'lesson-1',slug:'test-lesson',title:'Test lesson',description:'Example',blocks:[{id:'block-1',kind:'text',text:'Example text',url:''}]})
const draft=nextDocument(initial,'save',edit)
assert.equal(draft.published,null)
assert.equal(draft.version,1)
assert.equal(draft.draft.pages.at(-1).slug,'test-lesson')
const live=nextDocument(draft,'publish',edit)
assert.equal(live.published.brandName,'Test branding')
assert.equal(live.version,2)
const edit2=structuredClone(edit);edit2.brandName='Second brand'
const saved2=nextDocument(live,'save',edit2)
assert.equal(saved2.published.brandName,'Test branding')
const pub2=nextDocument(saved2,'publish',edit2)
assert.equal(pub2.published.brandName,'Second brand')
assert.equal(pub2.revisions[0].snapshot.brandName,'Test branding')
const restored=nextDocument(pub2,'restore',null,0)
assert.equal(restored.draft.brandName,'Test branding')
assert.equal(restored.published.brandName,'Second brand')
assert.equal(nextDocument(restored,'publish',restored.draft).published.brandName,'Test branding')
assert.throws(()=>nextDocument(pub2,'restore',null,99))
assert.equal(safeUrl('/logo.jpg'),true);assert.equal(safeUrl('https://example.org/resource'),true)
for(const bad of ['javascript:alert(1)','//evil.test','http://example.org','https://user:pass@example.org','data:text/html,x','/\\evil.test','/a b'])assert.equal(safeUrl(bad),false,bad)
const invalid=structuredClone(edit);invalid.logo='javascript:alert(1)';assert.throws(()=>validateSettings(invalid))
const invalidPage=structuredClone(edit);invalidPage.pages.push({...invalidPage.pages[0],id:'lesson-2'});assert.throws(()=>validateSettings(invalidPage))
const invalidQ=structuredClone(edit);invalidQ.questions.English[0].answer=4;assert.throws(()=>validateSettings(invalidQ))
const invalidColor=structuredClone(edit);invalidColor.accent='red;display:none';assert.throws(()=>validateSettings(invalidColor))
assert.equal(defaultSettings().ebooks.length,12)
assert.equal(Object.values(defaultSettings().questions).reduce((s,q)=>s+q.length,0),100)
console.log('PASS: CMS default content, validation, safe links, draft/published separation, revision and rollback, question answers, and duplicate URL prevention')
const old=structuredClone(defaultSettings());delete old.seo
assert.equal(validateSettings(old).seo,undefined)
const seoEdit=structuredClone(defaultSettings())
seoEdit.seo.learn.title='New learning directory'
seoEdit.seo.learn.noIndex=true
const seoDraft=nextDocument(initial,'save',seoEdit)
assert.equal(seoDraft.published,null)
const seoLive=nextDocument(seoDraft,'publish',seoEdit)
assert.equal(seoLive.published.seo.learn.title,'New learning directory')
assert.equal(seoLive.published.seo.learn.noIndex,true)
let backup=seoLive
for(let i=0;i<10;i++){const next=structuredClone(backup.draft);next.brandName='Backup '+i;backup=nextDocument(backup,'save',next)}
assert.equal(backup.backups.length,5)
assert.equal(backup.backups[0].snapshot.brandName,'Backup 8')
assert.equal(backup.published.seo.learn.title,'New learning directory')
assert.throws(()=>validateSettings({...seoEdit,seo:{...seoEdit.seo,learn:{title:'',description:'text',noIndex:false}}}))
const analytics=load('lib/cms/analytics.ts')
assert.equal(analytics.learningSection('/learn/my-lesson'),'learn')
assert.equal(analytics.learningSection('/admin'),null)
assert.equal(analytics.learningSection('/account'),null)
const emails=load('lib/cms/emailTemplates.ts')
for(const template of emails.authEmailTemplates){assert.match(emails.authEmailHtml(template),/\{\{ \.ConfirmationURL \}\}/)}
console.log('PASS: SEO backward compatibility, private drafts, five automatic draft backups, limited anonymous traffic scope, secure email placeholders')
const {defaultDesk,readDesk,searchDesk,emptyDesk}=load('lib/cms/studyDesk.ts')
const oldDesk=structuredClone(defaultSettings());delete oldDesk.desk
assert.equal(validateSettings(oldDesk).desk,undefined)
const customized=structuredClone(defaultSettings());customized.desk={...defaultDesk(),title:'Academic revision',notes:false}
assert.equal(validateSettings(customized).desk.notes,false)
assert.throws(()=>validateSettings({...customized,desk:{...customized.desk,enabled:'yes'}}))
assert.throws(()=>validateSettings({...customized,desk:{...customized.desk,title:''}}))
const deskDraft=nextDocument(initial,'save',customized)
assert.equal(deskDraft.published,null)
assert.deepEqual(nextDocument(deskDraft,'publish',customized).published.desk,customized.desk)
assert.deepEqual(readDesk('{invalid'),emptyDesk())
assert.deepEqual(readDesk(null),emptyDesk())
const raw={saved:['book:physics','book:physics','javascript:wrong'],tasks:[{id:'one',text:'Read a chapter',done:false},{id:'one',text:'duplicate',done:true},{id:'two',text:'Review',done:true},{id:'bad',text:'',done:false}],notes:'note'}
assert.deepEqual(readDesk(JSON.stringify(raw)),{saved:['book:physics'],tasks:[{id:'one',text:'Read a chapter',done:false},{id:'two',text:'Review',done:true}],notes:'note'})
assert.equal(readDesk(JSON.stringify({notes:'a'.repeat(5500)})).notes.length,5000)
const resources=[{id:'book:physics',title:'College Physics',description:'Optics',category:'Science',source:'OpenStax',href:'https://example.org'},{id:'book:math',title:'Algebra',description:'Solve equations',category:'Mathematics',source:'University',href:'https://example.org'}]
assert.deepEqual(searchDesk(resources,'  PHYSICS  optics ','All',false,[]),[resources[0]])
assert.deepEqual(searchDesk(resources,'','Science',true,['book:math']),[])
assert.deepEqual(searchDesk(resources,'','All',true,['book:math']),[resources[1]])
console.log('PASS: study desk legacy compatibility, validated admin controls, private drafts, bounded local storage, deduplicated bookmarks/tasks, resource filters')
const {validateFeedback}=load('lib/cms/feedback.ts')
const sample={section:'learn',category:'Suggestion',rating:5,message:'  More study practice, please.  '}
assert.deepEqual(validateFeedback(sample),{...sample,message:'More study practice, please.'})
for(const changes of [{rating:0},{rating:6},{rating:1.5},{section:'account'},{category:'bad'},{message:'x'.repeat(501)},{message:'test@example.org'},{website:'spam'}])assert.throws(()=>validateFeedback({...sample,...changes}))
const {makeMock,gradeMock}=load('lib/cms/mockTest.ts')
const mock=makeMock(defaultSettings().questions,()=>0.5)
assert.equal(mock.length,20)
assert.equal(new Set(mock.map(q=>q.prompt)).size,20)
assert.deepEqual(gradeMock(mock,{}),{correct:0,incorrect:0,skipped:20})
assert.deepEqual(gradeMock(mock,Object.fromEntries(mock.map((q,i)=>[i,q.answer]))),{correct:20,incorrect:0,skipped:0})
assert.deepEqual(gradeMock(mock,{0:mock[0].answer,1:(mock[1].answer+1)%4}),{correct:1,incorrect:1,skipped:18})
const {academicImage,scholarshipImage}=load('lib/data/academicSources.ts')
assert.ok(fs.existsSync('public'+academicImage('Engineering')))
assert.equal(scholarshipImage('/images/uni-nust.jpg'),'/images/academic/classroom.webp')
assert.equal(scholarshipImage('https://example.org/photo.jpg'),'https://example.org/photo.jpg')
const oldSources=structuredClone(defaultSettings());delete oldSources.officialTests
assert.equal(validateSettings(oldSources).officialTests,undefined)
assert.equal(defaultSettings().officialTests.length,10)
let badSource=structuredClone(defaultSettings());badSource.officialTests[0].url='javascript:alert(1)'
assert.throws(()=>validateSettings(badSource))
console.log('PASS: private-feedback validation, mixed mock scoring and uniqueness, educational images, safe and backward-compatible official sources')
const brandModel=load('lib/data/brand.ts').brand
const guides=load('lib/data/academicGuides.ts').academicGuides
assert.equal(defaultSettings().brandName,brandModel.name)
assert.equal(defaultSettings().pages.length,6)
assert.equal(new Set(guides.map(p=>p.slug)).size,guides.length)
for(const p of guides){assert.ok(p.blocks.length>=8);assert.ok(p.blocks.every(b=>b.kind!=='button'||safeUrl(b.url)))}
let invalidKind=structuredClone(defaultSettings());invalidKind.officialTests[0].kind='unrecognized'
assert.throws(()=>validateSettings(invalidKind))
assert.equal(defaultSettings().officialTests.filter(s=>s.kind==='admissions').length,3)
assert.equal(defaultSettings().officialTests.filter(s=>s.kind==='scholarship').length,2)
assert.equal(defaultSettings().officialTests.filter(s=>!s.kind||s.kind==='practice').length,5)
assert.deepEqual(validateSettings(defaultSettings()),defaultSettings())
console.log('PASS: brand defaults, six original learning guides, categorized official links and CMS validation')
