import type {Metadata} from 'next'
import type {CmsPage, CmsSettings, SeoRoute} from './model'

const ORIGIN = 'https://www.engineeryasin.xyz'
export const studySkillsPath = '/learn/resources/study-skills'
export const academicGuideSlugs = ['weekly-study-plan', 'scholarship-application-checklist', 'learning-from-worked-examples'] as const
export const academicSearchCopy: Record<SeoRoute, {title:string;description:string}> = {
  learn: {
    title: 'Academic Study Desk & Learning Resources',
    description: 'Organize your study plan, save open textbooks, revise with academic flashcards and explore independent learning guides for school, college and university.',
  },
  ebooks: {
    title: 'Free E-Books & Academic Study Resources',
    description: 'Find open textbooks and learning materials for mathematics, science, English, programming and engineering, with links to the original publishers.',
  },
  'study-practice': {
    title: 'Free Academic Practice Questions with Explanations',
    description: 'Practise general English, mathematics and science questions, check your answers and learn from explanations at your own pace.',
  },
}

type SearchEntry={title:string;description:string;noIndex:boolean}
export function academicSearchEntry(route:SeoRoute,entry:SearchEntry,defaults:SearchEntry):SearchEntry {
  const suggested=academicSearchCopy[route]
  return {title:entry.title===defaults.title?suggested.title:entry.title,description:entry.description===defaults.description?suggested.description:entry.description,noIndex:entry.noIndex}
}

export const academicGuideDirectoryCopy = {
  title: 'Academic Study Guides & Learning Methods',
  description: 'Read independent academic guides about weekly study planning, scholarship applications, worked examples and effective revision techniques.',
}
export const academicScholarshipCopy = {
  title: 'Scholarships for Students in Pakistan & Abroad',
  description: 'Explore national, international and intermediate scholarship categories for students. Verify individual deadlines and eligibility on official provider websites.',
}
export const academicTrackerCopy = {
  title: 'University Scholarship Deadline Tracker',
  description: 'Find official university funding sources, check application requirements and organize your own scholarship deadlines in a private browser-based tracker.',
}
export const studySkillsCopy = {
  title: 'Study Skills: Active Recall, Algebra and Circuits',
  description: 'Learn practical revision methods, solve a worked algebra example and practise checking voltage, current and resistance with a simple circuit problem.',
}

type SearchInput={title:string;description:string;noIndex?:boolean;kind?:'website'|'article';brand?:string}
export function academicMetadata(path:string,input:SearchInput):Metadata {
  const title=input.title.trim()
  const description=input.description.trim()
  const url=ORIGIN+path
  const brand=input.brand?.trim()||'Engineer Yasin'
  return {title,description,alternates:{canonical:url},robots:{index:!input.noIndex,follow:!input.noIndex},openGraph:{title,description,url,siteName:brand,type:input.kind||'website'},twitter:{card:'summary',title,description}}
}

// Only this fixed academic subset is eligible. Never enumerate the shared CMS page library into this feed.
export function academicSitemapPaths(cms:Pick<CmsSettings,'seo'|'pages'>|null,starter:readonly CmsPage[]):string[] {
  const paths = ['/guides','/scholarships','/scholarships/tracker',studySkillsPath]
  if (!cms) return paths // If published settings are unavailable, do not guess at CMS indexing preferences.
  for (const route of ['learn','ebooks','study-practice'] as const) {
    if (cms.seo?.[route]?.noIndex===false) paths.push('/'+route)
  }
  for (const slug of academicGuideSlugs) {
    const base=starter.find(page=>page.slug===slug)
    if (!base) continue
    const matching=cms.pages.filter(page=>page.slug===slug||page.id===base.id)
    const page=matching.length===0?base:matching.length===1?matching[0]:null
    if (page&&page.slug===slug&&page.id===base.id&&!page.noIndex) paths.push('/learn/'+slug)
  }
  return [...new Set(paths)]
}
export function academicSitemapXml(paths:readonly string[]):string {
  const escape=(value:string)=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>`  <url><loc>${escape(ORIGIN+path)}</loc></url>`).join('\n')+'\n</urlset>\n'
}

export function academicDraftChecks(page:Pick<CmsPage,'title'|'seoTitle'|'description'|'blocks'|'noIndex'>,otherTitles:readonly string[]) {
  const title=(page.seoTitle||page.title).trim()
  const summary=page.description.trim()
  const normalize=(value:string)=>value.trim().toLowerCase().replace(/\s+/g,' ')
  return [
    {label:'Descriptive search title',ok:title.length>=20&&title.length<=75,detail:'Aim for a concise, specific title. This is an editorial guideline, not a Google limit.'},
    {label:'Unique academic title',ok:!!title&&!otherTitles.some(t=>normalize(t)===normalize(title)),detail:'Compare against the other dedicated academic guide drafts.'},
    {label:'Useful page summary',ok:summary.length>=70&&summary.length<=180,detail:'Write a useful summary in natural language; Google may choose different snippet text.'},
    {label:'Clear section headings',ok:page.blocks.some(b=>b.kind==='heading'&&b.text.trim()),detail:'Organize the material into meaningful sections.'},
    {label:'Readable original text',ok:page.blocks.some(b=>b.kind==='text'&&b.text.trim().length>=60),detail:'Review educational accuracy and originality manually.'},
    {label:'Descriptive image text',ok:page.blocks.every(b=>b.kind!=='image'||!!b.text.trim()),detail:'Describe relevant learning images; no images are required.'},
    {label:'Meaningful link labels',ok:page.blocks.every(b=>b.kind!=='button'||!!b.text.trim()&&!/^(click here|here|link)$/i.test(b.text.trim())),detail:'Use the destination topic as the link label.'},
  ]
}
