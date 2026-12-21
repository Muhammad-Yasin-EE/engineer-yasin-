'use client'
import { createContext,useContext,useEffect,useState } from 'react'
import type { CmsSettings } from '@/lib/cms/model'
const Context=createContext<CmsSettings|null>(null)
export const useSiteCms=()=>useContext(Context)
export default function SiteCmsProvider({children}:{children:React.ReactNode}){
  const [published,setPublished]=useState<CmsSettings|null>(null)
  useEffect(()=>{
    let alive=true
    const load=()=>fetch('/api/site-cms',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(alive&&d)setPublished(previous=>JSON.stringify(previous)===JSON.stringify(d.published)?previous:d.published)}).catch(()=>{})
    load()
    window.addEventListener('focus',load)
    window.addEventListener('cms-published',load)
    return ()=>{alive=false;window.removeEventListener('focus',load);window.removeEventListener('cms-published',load)}
  },[])
  return <Context.Provider value={published}>{children}</Context.Provider>
}
