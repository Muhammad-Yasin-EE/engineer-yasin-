'use client'
import {useState} from 'react'
import Link from 'next/link'
import {BookOpen,CalendarDays,Bookmark,ExternalLink} from 'lucide-react'
import {scholarshipSources} from '@/lib/data/scholarshipSources'
import {deadlineLabel,type ScholarshipEntry} from '@/lib/cms/studyDesk'
import {useLocalDesk} from './useLocalDesk'
const field='w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900'
const button='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40'
export default function ScholarshipTracker(){
 const {desk,loaded,storageError,update}=useLocalDesk()
 const [query,setQuery]=useState(''),[region,setRegion]=useState('All'),[savedOnly,setSavedOnly]=useState(false)
 const entries=desk.scholarships||[]
 const results=scholarshipSources.filter(s=>(region==='All'||s.region===region)&&(!savedOnly||entries.some(e=>e.id===s.id))&&query.trim().toLowerCase().split(/\s+/).every(q=>[s.title,s.level,s.region,s.note].join(' ').toLowerCase().includes(q)))
 function setEntry(id:string,change:(old:ScholarshipEntry|undefined)=>ScholarshipEntry|undefined){
  update(d=>{const list=d.scholarships||[];const newEntry=change(list.find(x=>x.id===id));return {...d,scholarships:[...list.filter(x=>x.id!==id),...(newEntry?[newEntry]:[])]}})
 }
 return <section className="space-y-5">
  <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
   <div className="flex items-center gap-3"><CalendarDays className="h-6 w-6 shrink-0 text-teal-600"/><h2 className="text-xl font-bold">My scholarship deadlines</h2></div>
   <p className="mt-2 text-sm text-slate-600">Save programs, record a date confirmed on the provider's site and mark your application progress. Your saved dates and progress stay in this browser. No application forms or personal details are collected here.</p>
   <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><p className="text-2xl font-black">{entries.length}</p><p className="text-sm text-slate-600">Saved</p></div><div className="rounded-xl bg-slate-50 p-3"><p className="text-2xl font-black">{entries.filter(s=>s.applied).length}</p><p className="text-sm text-slate-600">Marked applied</p></div></div>
   <Link href="/learn" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline"><BookOpen className="h-4 w-4"/> Study desk and upcoming reminders</Link>
  </div>
  <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2"><label className="block space-y-1 text-sm font-semibold">Search programs<input type="search" className={field} value={query} maxLength={100} onChange={e=>setQuery(e.target.value)} placeholder="HEC, postgraduate, UK…"/></label><label className="block space-y-1 text-sm font-semibold">Region<select className={field} value={region} onChange={e=>setRegion(e.target.value)}><option>All</option><option>Pakistan</option><option>International</option></select></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={savedOnly} onChange={e=>setSavedOnly(e.target.checked)}/> Show saved programs only</label><p className="text-sm text-slate-600 sm:text-right" role="status">{results.length} result{results.length===1?'':'s'}</p></div>
  {storageError&&<p role="alert" className="rounded-xl bg-amber-50 p-3 text-sm">Browser storage is unavailable. Changes might not persist.</p>}
  <div className="grid gap-4 sm:grid-cols-2">{results.map(s=>{const entry=entries.find(x=>x.id===s.id);return <article key={s.id} className="min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 [overflow-wrap:anywhere]">
   <p className="text-xs font-semibold text-slate-600">{s.region} · {s.level}</p><h3 className="text-lg font-bold">{s.title}</h3><p className="rounded-lg bg-slate-50 p-2 text-sm font-semibold">{s.status}</p><p className="text-sm leading-relaxed text-slate-600">{s.note}</p>
   <p className="text-xs text-slate-500">Source checked {s.checked}. Recheck the provider before planning or applying.</p>
   <div className="flex flex-wrap gap-2"><a href={s.url} target="_blank" rel="noopener noreferrer" className={button}>Official source <ExternalLink className="h-4 w-4"/></a><button type="button" className={button} disabled={!loaded} aria-pressed={!!entry} onClick={()=>setEntry(s.id,old=>old?undefined:{id:s.id,applied:false})}><Bookmark className="h-4 w-4"/>{entry?'Remove saved':'Save program'}</button></div>
   {entry&&<div className="space-y-3 rounded-xl border border-slate-200 p-3"><label className="block space-y-1 text-sm font-semibold">Your verified deadline<input type="date" className={field} value={entry.deadline||''} onChange={e=>setEntry(s.id,old=>({...old||{id:s.id,applied:false},deadline:e.target.value||undefined}))}/></label><p className="text-sm font-semibold" role="status">{deadlineLabel(entry.deadline)}</p><label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={entry.applied} onChange={e=>setEntry(s.id,old=>({...old||{id:s.id,applied:false},applied:e.target.checked}))}/> I have submitted my application</label></div>}
  </article>})}</div>
  {!results.length&&<p className="rounded-xl border border-slate-200 bg-white p-5 text-sm">No matching scholarship programs. Change your filters or save a program from the directory.</p>}
 </section>
}
