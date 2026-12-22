// Academic learning workspace only. This state is saved locally, never sent to the server.
export type DeskSettings = { enabled:boolean; title:string; description:string; bookmarks:boolean; planner:boolean; notes:boolean; flashcards:boolean }
export const defaultDesk = ():DeskSettings => ({enabled:true,title:'Study desk',description:'Organize your study resources, make a checklist and revise at your own pace.',bookmarks:true,planner:true,notes:true,flashcards:true})
export const DESK_KEY='ey-learning-desk-v1'
export type DeskTask={id:string; text:string; done:boolean}
export type DeskState={saved:string[]; tasks:DeskTask[]; notes:string}
export const emptyDesk=():DeskState=>({saved:[],tasks:[],notes:''})
export function readDesk(raw:string|null):DeskState {
  if(!raw||raw.length>100000)return emptyDesk()
  try {
    const obj=JSON.parse(raw)
    if(!obj||typeof obj!=='object')return emptyDesk()
    const saved=Array.isArray(obj.saved)?Array.from(new Set<string>(obj.saved.filter((x:unknown)=>typeof x==='string'&&/^(page|book|tool|source):[a-z0-9_-]{1,100}$/i.test(x)))).slice(0,150):[]
    const tasks:DeskTask[]=Array.isArray(obj.tasks)?obj.tasks.filter((x:unknown):x is DeskTask=>!!x&&typeof x==='object'&&'id'in x&&typeof x.id==='string'&&/^[a-z0-9_-]{1,100}$/i.test(x.id)&&'text'in x&&typeof x.text==='string'&&!!x.text.trim()&&x.text.length<=180&&'done'in x&&typeof x.done==='boolean').slice(0,40):[]
    return {saved,tasks:tasks.filter((x,i)=>tasks.findIndex(t=>t.id===x.id)===i),notes:typeof obj.notes==='string'?obj.notes.slice(0,5000):''}
  }catch{return emptyDesk()}
}
export type DeskResource={id:string; title:string; description:string; category:string; source:string; href:string; external?:boolean; image?:string}
export function searchDesk(items:DeskResource[],query:string,category:string,savedOnly:boolean,saved:string[]):DeskResource[]{
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return items.filter(x=>(category==='All'||x.category===category)&&(!savedOnly||saved.includes(x.id))&&terms.every(t=>[x.title,x.description,x.category,x.source].join(' ').toLowerCase().includes(t)))
}
