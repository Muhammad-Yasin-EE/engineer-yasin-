import {starterGuides} from '../data/basicGuides'
import type {Block,CmsDocument,CmsPage,CmsSettings} from './model'

export const academicSlugs=starterGuides.map(p=>p.slug)
export const academicImages=['classroom','engineering','library','math','programming','science'].map(name=>'/images/academic/'+name+'.webp')
const allowedLinks=new Set(['/learn','/guides','/ebooks','/study-practice','/scholarships/tracker',...academicSlugs.map(s=>'/learn/'+s)])
const isRecord=(value:unknown):value is Record<string,unknown>=>!!value&&typeof value==='object'&&!Array.isArray(value)
const exactKeys=(v:Record<string,unknown>,keys:string[])=>Object.keys(v).every(k=>keys.includes(k))
function str(value:unknown,max:number,name:string,required=false):string{
 if(typeof value!=='string'||value.length>max||(required&&!value.trim()))throw new Error('Check '+name+' (maximum '+max+' characters).')
 return value
}
export function validateAcademicGuide(input:unknown):CmsPage{
 if(!isRecord(input)||!exactKeys(input,['id','slug','title','description','blocks','seoTitle','noIndex']))throw new Error('Invalid academic guide.')
 const slug=str(input.slug,80,'guide URL',true)
 if(!academicSlugs.includes(slug))throw new Error('This editor is limited to the three academic starter guides.')
 const id=str(input.id,100,'guide ID',true)
 if(!/^[a-z0-9][a-z0-9_-]{0,99}$/i.test(id))throw new Error('Invalid guide ID.')
 if(!Array.isArray(input.blocks)||input.blocks.length>25)throw new Error('Maximum 25 content blocks.')
 const blocks:Block[]=input.blocks.map(b=>{
  if(!isRecord(b)||!exactKeys(b,['id','kind','text','url'])||!['heading','text','image','button'].includes(String(b.kind)))throw new Error('Invalid block.')
  const id=str(b.id,100,'block ID',true),kind=b.kind as Block['kind']
  if(!/^[a-z0-9][a-z0-9_-]{0,99}$/i.test(id))throw new Error('Invalid block ID.')
  const text=str(b.text,kind==='text'?6000:2000,'block content',true),url=str(b.url,1400,'block URL')
  if(kind==='image'&&!academicImages.includes(url))throw new Error('Use a local academic image path.')
  if(kind==='button'&&!allowedLinks.has(url))throw new Error('Choose a listed academic link.')
  if((kind==='heading'||kind==='text')&&url!=='')throw new Error('Text blocks must not contain a URL field.')
  return {id,kind,text,url}
 })
 if(new Set(blocks.map(b=>b.id)).size!==blocks.length)throw new Error('Duplicate block ID.')
 if(!blocks.some(b=>b.kind==='text'))throw new Error('Add at least one paragraph.')
 if(input.noIndex!==undefined&&typeof input.noIndex!=='boolean')throw new Error('Invalid search indexing setting.')
 return {id,slug,title:str(input.title,140,'title',true),description:str(input.description,300,'summary',true),blocks,...(input.seoTitle===undefined?{}:{seoTitle:str(input.seoTitle,100,'search title')}),...(input.noIndex===undefined?{}:{noIndex:input.noIndex})}
}
function getGuide(settings:CmsSettings|null,slug:string):CmsPage{
 const base=starterGuides.find(p=>p.slug===slug)
 if(!base)throw new Error('Unknown guide.')
 const page=settings?.pages.find(p=>p.slug===slug)
 return page||base
}
export type AcademicEditorView={version:number;guides:{draft:CmsPage;published:CmsPage;customDraft:boolean;customPublished:boolean;backups:{at:string;version:number;page:CmsPage}[]}[];canPublish:boolean}
export function academicEditorView(doc:CmsDocument):AcademicEditorView{
 return {version:doc.version,canPublish:!!doc.published,guides:academicSlugs.map(slug=>({
  draft:getGuide(doc.draft.pages.some(p=>p.slug===slug)?doc.draft:doc.published,slug),
  published:getGuide(doc.published,slug),customDraft:doc.draft.pages.some(p=>p.slug===slug),customPublished:!!doc.published?.pages.some(p=>p.slug===slug),
  backups:(doc.backups||[]).filter(b=>b.snapshot.pages.some(p=>p.slug===slug)).map(b=>({at:b.at,version:b.version,page:getGuide(b.snapshot,slug)}))
 }))}
}
function replaceGuide(settings:CmsSettings,page:CmsPage):CmsSettings{
 const existing=settings.pages.find(p=>p.slug===page.slug)
 // Preserve each document's identity, and never replace an unrelated page by ID.
 const id=existing?.id||page.id
 if(settings.pages.some(p=>p.slug!==page.slug&&p.id===id))throw new Error('Conflicting page ID; use the existing CMS to review this conflict.')
 const updated={...page,id}
 const pages=existing?settings.pages.map(p=>p.slug===page.slug?updated:p):[...settings.pages,updated]
 if(pages.length>25)throw new Error('Guide limit reached.')
 const result={...settings,pages}
 if(JSON.stringify(result).length>180000)throw new Error('Content exceeds the CMS storage limit.')
 return result
}
export function updateAcademicGuide(doc:CmsDocument,action:'save'|'publish',input:unknown,at=new Date().toISOString()):CmsDocument{
 const page=validateAcademicGuide(input)
 const existing=academicEditorView(doc).guides.find(g=>g.draft.slug===page.slug)!
 if(existing.draft.id!==page.id)throw new Error('Guide identity changed; reload before saving.')
 const draft=replaceGuide(doc.draft,page)
 const backups=doc.version>0?[{at,version:doc.version,snapshot:doc.draft},...(doc.backups||[])].slice(0,5):doc.backups||[]
 if(action==='save')return {...doc,version:doc.version+1,draft,backups}
 // Never activate all global default settings as a side effect of guide publication.
 if(!doc.published)throw new Error('No existing published CMS document; save the guide as a draft only.')
 const published=replaceGuide(doc.published,page)
 const revisions=doc.publishedAt?[{at:doc.publishedAt,snapshot:doc.published},...doc.revisions].slice(0,8):doc.revisions
 return {...doc,version:doc.version+1,draft,published,publishedAt:at,revisions,backups}
}
export function guideBackup(page:CmsPage,now=new Date().toISOString()):string{
 return JSON.stringify({format:'engineer-yasin-academic-guide-v1',exportedAt:now,guide:validateAcademicGuide(page)},null,2)
}
export function parseGuideBackup(raw:string,slug:string,id:string):CmsPage{
 if(raw.length>180000)throw new Error('Backup is too large.')
 const inFile:unknown=JSON.parse(raw)
 if(!isRecord(inFile)||!exactKeys(inFile,['format','exportedAt','guide'])||inFile.format!=='engineer-yasin-academic-guide-v1'||typeof inFile.exportedAt!=='string'||!Number.isFinite(Date.parse(inFile.exportedAt)))throw new Error('Not a valid academic guide backup.')
 const page=validateAcademicGuide(inFile.guide)
 if(page.slug!==slug||page.id!==id)throw new Error('Backup belongs to a different guide.')
 return page
}
export const academicLinkOptions=[...allowedLinks]
