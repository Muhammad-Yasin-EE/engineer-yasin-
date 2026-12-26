'use client'
import {usePathname} from 'next/navigation'
import {useEffect,useRef} from 'react'
import {learningSection} from '@/lib/cms/analytics'
export default function LearningAnalytics(){
  const path=usePathname(),last=useRef<string|null>(null)
  useEffect(()=>{
    if(last.current===path)return
    last.current=path
    const section=learningSection(path)
    if(!section||navigator.doNotTrack==='1'||(navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl===true)return
    fetch('/api/learning-view',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({section}),keepalive:true,credentials:'omit'}).catch(()=>{})
  },[path])
  return null
}
