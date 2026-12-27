import type {CmsPage} from './model'
export type AcademicCheck={message:string;type:'content'|'accessibility'|'link'}
const academicRoutes=new Set(['/learn','/guides','/ebooks','/study-practice','/scholarships/tracker','/account/privacy'])
// Local checks only. Never requests external URLs or private admin endpoints.
export function academicPageChecks(page:CmsPage,slugs:readonly string[]):AcademicCheck[]{
 const checks:AcademicCheck[]=[]
 const add=(type:AcademicCheck['type'],message:string)=>checks.push({type,message})
 if(!page.title.trim())add('content','Add a page title.')
 if(!page.description.trim())add('content','Add a clear page summary.')
 if(!page.blocks.some(b=>b.kind==='text'&&b.text.trim()))add('content','Add at least one readable text block.')
 const links=new Set<string>()
 for(const block of page.blocks){
  if(block.kind==='image'&&!block.text.trim())add('accessibility','Image is missing a descriptive caption or alternative text.')
  if(block.kind!=='button')continue
  if(!block.text.trim()||/^(click here|here|link)$/i.test(block.text.trim()))add('accessibility','Use a descriptive link label instead of a generic label.')
  if(links.has(block.url))add('link','Duplicate destination in this guide.')
  links.add(block.url)
  const path=block.url.split(/[?#]/,1)[0].replace(/\/$/,'')
  if(path.startsWith('/learn/')&&!slugs.includes(path.slice('/learn/'.length)))add('link','Learning page destination is not in the current draft or starter guides.')
  else if(!path.startsWith('/learn/')&&!academicRoutes.has(path))add('link','Review this destination manually; its availability has not been checked.')
 }
 return checks
}
