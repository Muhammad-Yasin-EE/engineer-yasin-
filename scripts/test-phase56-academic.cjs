const assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript'),Module=require('node:module')
const old=Module._extensions['.ts']
Module._extensions['.ts']=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename)
try{
 const editor=require('../lib/cms/academicEditor.ts')
 const {defaultSettings,defaultDocument,validateSettings}=require('../lib/cms/model.ts')
 const {starterGuides}=require('../lib/data/basicGuides.ts')
 const clone=x=>JSON.parse(JSON.stringify(x))
 const base=defaultSettings(),other={id:'unrelated-page',slug:'unrelated',title:'Unrelated',description:'Leave unchanged',blocks:[]}
 base.pages=[other,...starterGuides.map(clone)]
 const published=clone(base),draft=clone(base)
 draft.brandName='Unpublished unrelated change'
 draft.pages[0].title='Unpublished unrelated page'
 draft.pages[2].title='Unpublished other guide'
 const doc={...defaultDocument(),version:7,published,draft,publishedAt:'2026-12-27T00:00:00.000Z'}
 const p={...starterGuides[0],title:'Updated academic guide'}
 const before=JSON.stringify(doc)
 const save=editor.updateAcademicGuide(doc,'save',p)
 assert.equal(save.version,8);assert.deepEqual(save.published,published);assert.equal(save.draft.pages[1].title,p.title)
 assert.equal(save.draft.brandName,draft.brandName)
 const pub=editor.updateAcademicGuide(doc,'publish',p)
 assert.equal(pub.version,8);assert.equal(pub.published.pages[1].title,p.title)
 assert.deepEqual(pub.published,{...published,pages:published.pages.map(x=>x.slug===p.slug?p:x)})
 assert.deepEqual(pub.draft,{...draft,pages:draft.pages.map(x=>x.slug===p.slug?p:x)})
 assert.equal(pub.revisions.length,1);assert.equal(pub.backups.length,1)
 assert.deepEqual(validateSettings(pub.published),pub.published)
 assert.equal(JSON.stringify(doc),before)
 const v=editor.academicEditorView(pub)
 assert.equal(v.guides.length,3);assert.equal(v.guides[0].draft.title,p.title)
 assert.equal(JSON.stringify(v).includes('Unpublished unrelated change'),false)
 assert.equal(JSON.stringify(v).includes('Unpublished unrelated page'),false)
 const file=editor.guideBackup(p);assert.deepEqual(editor.parseGuideBackup(file,p.slug,p.id),p)
 assert.throws(()=>editor.parseGuideBackup(file,starterGuides[1].slug,p.id))
 assert.throws(()=>editor.parseGuideBackup(file,p.slug,'other'))
 assert.throws(()=>editor.updateAcademicGuide(defaultDocument(),'publish',p))
 assert.throws(()=>editor.updateAcademicGuide(doc,'save',{...p,id:'unrelated-page'}))
 for(const block of [
  {...p.blocks[0],kind:'button',url:'/unrelated'},
  {...p.blocks[0],kind:'button',url:'//evil.example'},
  {...p.blocks[0],kind:'button',url:'/%2fexample'},
  {...p.blocks[0],kind:'image',url:'https://example.org/image.png'},
  {...p.blocks[0],kind:'image',url:'/images/academic/nonexistent.webp'},
  {...p.blocks[0],text:''}
 ])assert.throws(()=>editor.validateAcademicGuide({...p,blocks:[block,p.blocks[1]]}))
 for(const name of ['slug','title','description','blocks'])assert.throws(()=>editor.validateAcademicGuide({...p,[name]:null}))
 assert.throws(()=>editor.validateAcademicGuide({...p,brandName:'Not a guide field'}))
 assert.throws(()=>editor.validateAcademicGuide({...p,slug:'unrelated'}))
 assert.throws(()=>editor.validateAcademicGuide({...p,blocks:[p.blocks[0],p.blocks[0],p.blocks[1]]}))
 assert.throws(()=>editor.parseGuideBackup('x'.repeat(180001),p.slug,p.id))
 const route=fs.readFileSync('app/api/admin/academic-guides/route.ts','utf8')
 assert.equal((route.match(/await requireAdmin\(\)/g)||[]).length,2)
 assert.match(route,/request.headers.get\('origin'\)!==new URL\(request.url\).origin/)
 assert.match(route,/current.version!==version/);assert.match(route,/writeCmsDocument\(version,next\)/)
 console.log('PASS: single-guide publication preserves unrelated drafts and live settings; scoped backup, cross-guide rejection, URL validation, identity and authorization guards.')
}finally{if(old)Module._extensions['.ts']=old;else delete Module._extensions['.ts']}
