import {officialPracticeSources,type PracticeSource} from '../data/academicSources'
import {brand} from '../data/brand'
import {academicGuides} from '../data/academicGuides'
import {defaultDesk,type DeskSettings} from './studyDesk'
import { ebookResources, ebookSubjects, type EbookResource } from '../data/ebookResources'
import { studyQuestions, studySubjects, type StudySubject, type StudyQuestion } from '../data/generalStudyPractice'

export const CMS_ID = 'cms:v3'
export type Block = { id: string; kind: 'heading' | 'text' | 'image' | 'button'; text: string; url: string }
export type SeoEntry = { title:string; description:string; noIndex:boolean }
export const seoRoutes=['learn','ebooks','study-practice'] as const
export type SeoRoute=(typeof seoRoutes)[number]
export type SeoSettings=Record<SeoRoute,SeoEntry>
export const defaultSeo=():SeoSettings=>({learn:{title:'Learning pages',description:'Independent academic learning pages and resources',noIndex:false},ebooks:{title:'Free E-Books & Study Resources',description:'Browse open textbooks and learning guides for mathematics, science, English, programming and engineering.',noIndex:false},'study-practice':{title:'Free Academic Study Practice',description:'Practice original English, mathematics, science and logical reasoning questions with explanations and instant feedback.',noIndex:false}})
export type CmsPage = { id: string; slug: string; title: string; description: string; blocks: Block[]; seoTitle?:string; noIndex?:boolean }
export type CmsSettings = {
  brandName: string; tagline: string; logo: string; accent: string; footerText: string;
  announcement: string; announcementLink: string; showAnnouncement: boolean;
  libraryLabel: string; practiceLabel: string; scholarshipLabel: string; learnLabel: string;
  showEducationHome: boolean; homeTitle: string; homeText: string; homeBlocks: Block[];
  ebookTitle: string; ebookIntro: string; practiceTitle: string; practiceIntro: string;
  seo?:SeoSettings; desk?:DeskSettings; officialTests?:PracticeSource[];
  pages: CmsPage[]; ebooks: EbookResource[]; questions: Record<StudySubject, StudyQuestion[]>;
}
export type Revision = { at: string; snapshot: CmsSettings }
export type ContentBackup = { at:string; version:number; snapshot:CmsSettings }
export type CmsDocument = { backups?:ContentBackup[]; version: number; draft: CmsSettings; published: CmsSettings | null; revisions: Revision[]; publishedAt: string | null }

export function defaultSettings(): CmsSettings {
  return {
    brandName: brand.name, tagline: brand.tagline, logo: '/logo.jpg', accent: brand.accent,
    footerText: brand.footer,
    showAnnouncement: false, announcement: '', announcementLink: '',
    libraryLabel: 'E-books', practiceLabel: 'Practice tests', scholarshipLabel: 'Scholarships', learnLabel: 'Learning hub',
    showEducationHome: true, homeTitle: brand.title, homeText: brand.description, homeBlocks: [],
    ebookTitle: 'Free E-Books & Study Resources',
    ebookIntro: 'Find open textbooks, lecture notes and programming guides for school, college and university study. Every resource links to its original publisher.',
    practiceTitle: 'Free academic study practice', practiceIntro: 'Choose a subject, answer each question and learn from the explanations. No account required.',
    seo:defaultSeo(),desk:defaultDesk(),officialTests:officialPracticeSources.map(s=>({...s})),pages: academicGuides.map(p=>({...p,blocks:p.blocks.map(b=>({...b}))})), ebooks: ebookResources.map(e=>({...e})),
    questions: Object.fromEntries(studySubjects.map(s=>[s, studyQuestions[s].map(q=>({...q,options:[...q.options]}))])) as unknown as CmsSettings['questions'],
  }
}
export function defaultDocument(): CmsDocument { return {version:0,draft:defaultSettings(),published:null,revisions:[],publishedAt:null} }
export function safeUrl(value: string, local = true): boolean {
  if (!value || value.length > 1400 || /[\u0000-\u0020\\]/.test(value)) return false
  if (local && value.startsWith('/') && !value.startsWith('//')) return true
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password }
  catch { return false }
}
const validId = (s: string) => /^[a-z0-9][a-z0-9_-]{0,99}$/i.test(s)
const isObject = (v: unknown): v is Record<string,unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
function string(v:unknown,field:string,max:number,optional=false):string {
  if (typeof v !== 'string' || v.length>max || (!optional&&!v.trim())) throw new Error('Check '+field+' (maximum '+max+' characters).')
  return v
}
function url(v:unknown,field:string,optional=false,local=true):string {
  const s=string(v,field,1400,optional)
  if (s && !safeUrl(s,local)) throw new Error('Use HTTPS or a valid internal path for '+field+'.')
  return s
}
function bool(v:unknown,field:string) { if(typeof v!=='boolean') throw new Error('Invalid '+field); return v }
function list(v:unknown,max:number,field:string):unknown[] { if(!Array.isArray(v)||v.length>max) throw new Error('Maximum '+max+' '+field+'.');return v }
function unique<T>(items:T[], key:(x:T)=>string, field:string):T[] {
  if(new Set(items.map(key)).size!==items.length) throw new Error('Duplicate '+field+'.')
  return items
}
function identifier(v:unknown,field:string){const s=string(v,field,100);if(!validId(s))throw new Error('Invalid '+field);return s}
function blocks(v:unknown):Block[] {
  return unique(list(v,25,'blocks').map(b=>{
    if(!isObject(b)||!['heading','text','image','button'].includes(String(b.kind)))throw new Error('Invalid block')
    const kind=b.kind as Block['kind']
    return {id:identifier(b.id,'block ID'),kind,text:string(b.text,'block text',kind==='text'?6000:2000,true),
      url:kind==='image'||kind==='button'?url(b.url,'block URL',false):''}
  }),x=>x.id,'block IDs')
}
export function validateSettings(v:unknown):CmsSettings {
  if(!isObject(v))throw new Error('Invalid CMS document')
  if(typeof v.accent!=='string'||!/^#[0-9a-f]{6}$/i.test(v.accent))throw new Error('Choose a valid accent colour.')
  const pages=unique(list(v.pages,25,'pages').map(p=>{
    if(!isObject(p))throw new Error('Invalid page')
    const slug=string(p.slug,'page slug',80)
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw new Error('Page URLs use lowercase letters, digits and hyphens.')
    return {id:identifier(p.id,'page ID'),slug,title:string(p.title,'page title',140),description:string(p.description,'page description',300,true),blocks:blocks(p.blocks),...(p.seoTitle!==undefined?{seoTitle:string(p.seoTitle,'SEO title',100,true)}:{}),...(p.noIndex!==undefined?{noIndex:bool(p.noIndex,'index setting')}:{})}
  }),x=>x.slug,'page URLs')
  unique(pages,x=>x.id,'page IDs')
  const ebooks=unique(list(v.ebooks,100,'resources').map(e=>{
    if(!isObject(e)||!ebookSubjects.includes(e.subject as never))throw new Error('Invalid book subject')
    return {id:identifier(e.id,'book ID'),title:string(e.title,'book title',200),subject:e.subject as EbookResource['subject'],publisher:string(e.publisher,'publisher',100),level:string(e.level,'level',80),description:string(e.description,'book description',1000,true),url:url(e.url,'publisher link',false,false),...(e.image!==undefined?{image:url(e.image,'book image',true)}:{})}
  }),x=>x.id,'book IDs')
  if(!isObject(v.questions))throw new Error('Invalid study questions')
  const qDoc=v.questions
  const questions=Object.fromEntries(studySubjects.map(s=>{
    const items=list(qDoc[s],100,'questions per subject').map(q=>{
      if(!isObject(q)||!Array.isArray(q.options)||q.options.length!==4||typeof q.answer!=='number'||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)throw new Error('Each question needs four options and one correct answer.')
      return {prompt:string(q.prompt,'question',1000),options:q.options.map(o=>string(o,'answer option',400)),answer:q.answer,explanation:string(q.explanation,'explanation',1500)}
    })
    if(!items.length)throw new Error('Keep at least one question per subject.')
    return [s,items]
  })) as unknown as CmsSettings['questions']
  const seo=defaultSeo()
  if(v.seo!==undefined){
    if(!isObject(v.seo))throw new Error('Invalid SEO settings')
    for(const route of seoRoutes){const entry=v.seo[route];if(!isObject(entry))throw new Error('Missing SEO setting');seo[route]={title:string(entry.title,'SEO title',100),description:string(entry.description,'SEO description',300),noIndex:bool(entry.noIndex,'SEO indexing')}}
  }
  let desk:DeskSettings|undefined
  if(v.desk!==undefined){
    if(!isObject(v.desk))throw new Error('Invalid study desk settings')
    const d=v.desk
    desk={enabled:bool(d.enabled,'study desk'),title:string(d.title,'study desk title',100),description:string(d.description,'study desk introduction',300,true),bookmarks:bool(d.bookmarks,'bookmarks'),planner:bool(d.planner,'planner'),notes:bool(d.notes,'notes'),flashcards:bool(d.flashcards,'flashcards')}
  }
  const officialTests=v.officialTests===undefined?undefined:unique(list(v.officialTests,25,'official test sources').map(t=>{
    if(!isObject(t))throw new Error('Invalid test source')
    if(t.kind!==undefined&&!['practice','admissions','scholarship'].includes(t.kind as string))throw new Error('Invalid resource type')
    if(t.checkedAt!==undefined&&(typeof t.checkedAt!=='string'||(t.checkedAt!==''&&!/^\d{4}-\d{2}-\d{2}$/.test(t.checkedAt))))throw new Error('Use YYYY-MM-DD for source check date')
    return {id:identifier(t.id,'source ID'),title:string(t.title,'test title',150),provider:string(t.provider,'official provider',100),description:string(t.description,'source description',600,true),url:url(t.url,'official test link',false,false),subject:string(t.subject,'source subject',60),...(t.image!==undefined?{image:url(t.image,'source image',true)}:{}),...(t.kind!==undefined?{kind:t.kind as PracticeSource['kind']}:{}),...(t.checkedAt!==undefined?{checkedAt:t.checkedAt as string}:{})}
  }),t=>t.id,'test source IDs')
  const s = {
    brandName:string(v.brandName,'brand name',45),tagline:string(v.tagline,'tagline',48,true),logo:url(v.logo,'logo'),accent:v.accent,
    footerText:string(v.footerText,'footer text',1000,true),announcement:string(v.announcement,'announcement',240,true),
    announcementLink:url(v.announcementLink,'announcement link',true),showAnnouncement:bool(v.showAnnouncement,'announcement setting'),
    libraryLabel:string(v.libraryLabel,'library menu',25),practiceLabel:string(v.practiceLabel,'practice menu',25),
    scholarshipLabel:string(v.scholarshipLabel,'scholarship menu',25),learnLabel:string(v.learnLabel,'learning pages menu',25),
    showEducationHome:bool(v.showEducationHome,'home section'),homeTitle:string(v.homeTitle,'home title',140),homeText:string(v.homeText,'home text',2000,true),
    homeBlocks:blocks(v.homeBlocks),ebookTitle:string(v.ebookTitle,'E-books title',140),ebookIntro:string(v.ebookIntro,'E-books introduction',2000,true),
    practiceTitle:string(v.practiceTitle,'study practice title',140),practiceIntro:string(v.practiceIntro,'study practice intro',2000,true),
    ...(v.seo!==undefined?{seo}:{}),...(desk?{desk}:{}),...(officialTests!==undefined?{officialTests}:{}),pages,ebooks,questions,
  }
  if(JSON.stringify(s).length>180000)throw new Error('Content is too large. Split long lessons into shorter pages.')
  return s
}
export function nextDocument(current:CmsDocument,action:'save'|'publish'|'restore',input:unknown,index?:number):CmsDocument {
  const prior=current.backups||[]
  const snapshot=current.version>0&&(!prior[0]||JSON.stringify(prior[0].snapshot)!==JSON.stringify(current.draft))?[{at:new Date().toISOString(),version:current.version,snapshot:current.draft},...prior].slice(0,5):prior
  if(action==='restore'){
    if(!Number.isInteger(index)||index===undefined||!current.revisions[index])throw new Error('Revision not found.')
    return {...current,backups:snapshot,version:current.version+1,draft:current.revisions[index].snapshot}
  }
  const draft=validateSettings(input)
  if(action==='save')return {...current,backups:snapshot,draft,version:current.version+1}
  const at=new Date().toISOString()
  const revisions=current.published&&current.publishedAt?[{at:current.publishedAt,snapshot:current.published},...current.revisions].slice(0,8):current.revisions
  return {version:current.version+1,draft,published:draft,publishedAt:at,revisions,backups:snapshot}
}
