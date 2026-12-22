'use client'
import {useEffect,useState} from 'react'
import {useSiteCms} from './SiteCmsProvider'
import {studySubjects,studyQuestions} from '@/lib/data/generalStudyPractice'
export default function DailyAcademic(){
 const s=useSiteCms()
 const [day,setDay]=useState<number|null>(null),[selected,setSelected]=useState<number|null>(null)
 useEffect(()=>{function refresh(){const stamp=new Date(Date.now()+5*60*60*1000);setDay(Math.floor(stamp.getTime()/86400000))}refresh();const id=window.setInterval(refresh,60000);return()=>clearInterval(id)},[])
 const bank=s?.questions||studyQuestions
 const all=studySubjects.flatMap(subject=>bank[subject].map(q=>({...q,subject})))
 const index=day===null?null:Math.floor(day%all.length)
 const q=index===null?null:all[index]
 useEffect(()=>setSelected(null),[index])
 if(!q)return null
 return <section className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-black text-teal-950">Daily academic question</h2><span className="text-xs font-bold text-teal-800">{q.subject} · Pakistan date</span></div><p className="font-semibold">{q.prompt}</p><div className="grid gap-2 sm:grid-cols-2">{q.options.map((o,i)=><button key={i} disabled={selected!==null} onClick={()=>setSelected(i)} className={'min-h-11 rounded-lg border p-3 text-left text-sm font-semibold '+(selected!==null&&i===q.answer?'border-emerald-600 bg-emerald-100':selected===i?'border-rose-500 bg-rose-50':'border-teal-200 bg-white')}>{o}</button>)}</div>{selected!==null&&<p role="status" className="rounded-lg bg-white p-3 text-sm"><strong>{selected===q.answer?'Correct!':'Review the correct answer.'}</strong> {q.explanation}</p>}</section>
}
