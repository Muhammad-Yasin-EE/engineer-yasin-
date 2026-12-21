'use client'
import { createContext,useContext,useEffect,useState } from 'react'
import {usePathname} from 'next/navigation'
import {isAuthPage} from '@/lib/data/authFlow'
import type { CmsSettings } from '@/lib/cms/model'
const Context=createContext<CmsSettings|null>(null)
export const useSiteCms=()=>useContext(Context)
export default function SiteCmsProvider({children}:{children:React.ReactNode}){
  const pathname=usePathname()
  const authPage=isAuthPage(pathname)
  const [published,setPublished]=useState<CmsSettings|null>(null)
  useEffect(()=>{
    if(authPage)return
    let alive=true
    let active:AbortController|undefined
    const load=()=>{active?.abort();const controller=new AbortController();active=controller;fetch('/api/site-cms',{cache:'no-store',signal:controller.signal}).then(r=>r.ok?r.json():null).then(d=>{if(alive&&!controller.signal.aborted&&d)setPublished(previous=>JSON.stringify(previous)===JSON.stringify(d.published)?previous:d.published)}).catch(()=>{})}
    load()
    window.addEventListener('focus',load)
    window.addEventListener('cms-published',load)
    return ()=>{alive=false;active?.abort();window.removeEventListener('focus',load);window.removeEventListener('cms-published',load)}
  },[authPage])
  return <Context.Provider value={published}>{children}</Context.Provider>
}
