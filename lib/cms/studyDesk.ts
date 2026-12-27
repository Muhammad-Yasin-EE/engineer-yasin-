// General academic workspace only; all visitor state remains in browser storage.
export type DeskSettings = { enabled:boolean; title:string; description:string; bookmarks:boolean; planner:boolean; notes:boolean; flashcards:boolean }
export const defaultDesk = ():DeskSettings => ({enabled:true,title:'Study desk',description:'Organize your study resources, make a checklist and revise at your own pace.',bookmarks:true,planner:true,notes:true,flashcards:true})
export const DESK_KEY='ey-learning-desk-v1'
export type DeskTask={id:string; text:string; done:boolean; dueDate?:string}
export type ScholarshipEntry={id:string; deadline?:string; applied:boolean}
export type ReviewMark='again'|'known'
export type DeskState={saved:string[]; tasks:DeskTask[]; notes:string; scholarships?:ScholarshipEntry[]; review?:Record<string,ReviewMark>}
export const emptyDesk=():DeskState=>({saved:[],tasks:[],notes:''})
export function validDate(value:unknown): value is string {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false
  const date=new Date(value+'T00:00:00Z')
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value
}
export function localToday(date=new Date()):string{
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
export function daysUntil(date:string|undefined,today=localToday()):number|null{
  if(!validDate(date)||!validDate(today))return null
  return Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000)
}
export function deadlineLabel(date:string|undefined,today=localToday()):string{
  const days=daysUntil(date,today)
  return days===null?'No deadline set':days<0?'Past due':days===0?'Due today':days===1?'Due tomorrow':days+' days left'
}
export function toggleBookmark(desk:DeskState,id:string):DeskState {
  if(!/^(page|book|tool|source):[a-z0-9_-]{1,100}$/i.test(id))return desk
  return {...desk,saved:desk.saved.includes(id)?desk.saved.filter(x=>x!==id):[...desk.saved,id].slice(0,150)}
}
export function readDesk(raw:string|null):DeskState {
  if(!raw||raw.length>100000)return emptyDesk()
  try {
    const obj=JSON.parse(raw)
    if(!obj||typeof obj!=='object')return emptyDesk()
    const saved=Array.isArray(obj.saved)?Array.from(new Set<string>(obj.saved.filter((x:unknown)=>typeof x==='string'&&/^(page|book|tool|source):[a-z0-9_-]{1,100}$/i.test(x)))).slice(0,150):[]
    const tasks:DeskTask[]=Array.isArray(obj.tasks)?obj.tasks.filter((x:unknown):x is DeskTask=>!!x&&typeof x==='object'&&'id'in x&&typeof x.id==='string'&&/^[a-z0-9_-]{1,100}$/i.test(x.id)&&'text'in x&&typeof x.text==='string'&&!!x.text.trim()&&x.text.length<=180&&'done'in x&&typeof x.done==='boolean').slice(0,40).map((x:DeskTask)=>({id:x.id,text:x.text,done:x.done,...(validDate(x.dueDate)?{dueDate:x.dueDate}:{})})):[]
    const entries:ScholarshipEntry[]=Array.isArray(obj.scholarships)?obj.scholarships.filter((x:unknown):x is ScholarshipEntry=>!!x&&typeof x==='object'&&'id'in x&&typeof x.id==='string'&&/^[a-z0-9_-]{1,100}$/i.test(x.id)&&'applied'in x&&typeof x.applied==='boolean').slice(0,50).map((x:ScholarshipEntry)=>({id:x.id,applied:x.applied,...(validDate(x.deadline)?{deadline:x.deadline}:{})})):[]
    const scholarships=entries.filter((x,i)=>entries.findIndex(t=>t.id===x.id)===i)
    const review:Record<string,ReviewMark>={}
    if(obj.review&&typeof obj.review==='object'&&!Array.isArray(obj.review)){for(const [key,value] of Object.entries(obj.review).slice(0,200)){if(/^(english|mathematics|science):[a-f0-9]{8}$/.test(key)&&(value==='again'||value==='known'))review[key]=value}}
    return {saved,tasks:tasks.filter((x,i)=>tasks.findIndex(t=>t.id===x.id)===i),notes:typeof obj.notes==='string'?obj.notes.slice(0,5000):'',...(scholarships.length?{scholarships}:{}),...(Object.keys(review).length?{review}:{})}
  }catch{return emptyDesk()}
}
export type DeskResource={id:string; title:string; description:string; category:string; source:string; href:string; external?:boolean; image?:string}
export function searchDesk(items:DeskResource[],query:string,category:string,savedOnly:boolean,saved:string[]):DeskResource[]{
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return items.filter(x=>(category==='All'||x.category===category)&&(!savedOnly||saved.includes(x.id))&&terms.every(t=>[x.title,x.description,x.category,x.source].join(' ').toLowerCase().includes(t)))
}

// Import only browser study data. Refuse malformed files rather than silently deleting existing work.
export function parseStudyBackup(raw:string):DeskState{
  if(raw.length>100000)throw new Error('Study backup is too large.')
  let value:unknown
  try{value=JSON.parse(raw)}catch{throw new Error('This is not a valid JSON study backup.')}
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Unsupported study backup.')
  const obj=value as Record<string,unknown>
  const allowed=['saved','tasks','notes','scholarships','review']
  if(Object.keys(obj).some(k=>!allowed.includes(k))||!Array.isArray(obj.saved)||!Array.isArray(obj.tasks)||typeof obj.notes!=='string'||(obj.scholarships!==undefined&&!Array.isArray(obj.scholarships))||(obj.review!==undefined&&(!obj.review||typeof obj.review!=='object'||Array.isArray(obj.review))))throw new Error('Unsupported study backup.')
  const clean=readDesk(raw)
  if(clean.saved.length!==obj.saved.length||clean.tasks.length!==obj.tasks.length||clean.notes!==obj.notes||(obj.scholarships&&Array.isArray(obj.scholarships)&&obj.scholarships.length!==(clean.scholarships||[]).length)||(obj.review&&Object.keys(obj.review).length!==Object.keys(clean.review||{}).length))throw new Error('This backup contains invalid or oversized study data.')
  const validFields=(rawItems:unknown[],cleanItems:object[])=>rawItems.every((item,i)=>!!item&&typeof item==='object'&&Object.entries(item).every(([key,value])=>Object.hasOwn(cleanItems[i],key)&&(cleanItems[i] as Record<string,unknown>)[key]===value))
  if(!validFields(obj.tasks,clean.tasks)||!validFields((obj.scholarships as unknown[]|undefined)||[],clean.scholarships||[]))throw new Error('This backup contains invalid tasks or dates.')
  return clean
}
