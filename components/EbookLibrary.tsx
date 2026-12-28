'use client'

import { useMemo, useState } from 'react'
import { BookOpen, ExternalLink, Search, Bookmark } from 'lucide-react'
import AcademicCardImage from './cms/AcademicCardImage'
import {useLocalDesk} from './cms/useLocalDesk'
import {toggleBookmark} from '@/lib/cms/studyDesk'
import { ebookSubjects, ebookResources, type EbookSubject } from '@/lib/data/ebookResources'

import {academicImage} from '@/lib/data/academicSources'
import {useSiteCms} from './cms/SiteCmsProvider'

export default function EbookLibrary() {
  const cms=useSiteCms()
  const bookmarks=cms?.desk?.enabled!==false&&cms?.desk?.bookmarks!==false
  const {desk,loaded,storageError,update}=useLocalDesk()
  const [savedOnly,setSavedOnly]=useState(false),[level,setLevel]=useState('All'),[limit,setLimit]=useState(12)
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState<EbookSubject | 'All'>('All')
  const allResources=cms?.ebooks ?? ebookResources
  const levels=useMemo(()=>Array.from(new Set(allResources.map(r=>r.level))),[allResources])
  const indexed=useMemo(()=>allResources.map(resource=>({resource,search:[resource.title,resource.subject,resource.publisher,resource.level,resource.description].join(' ').toLowerCase()})),[allResources])
  const saved=useMemo(()=>new Set(desk.saved),[desk.saved])
  const resources=useMemo(()=>{
    const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return indexed.filter(({resource:r,search})=>(!bookmarks||!savedOnly||saved.has('book:'+r.id))&&(level==='All'||r.level===level)&&(subject==='All'||r.subject===subject)&&terms.every(t=>search.includes(t))).map(r=>r.resource)
  },[indexed,query,subject,level,savedOnly,bookmarks,saved])
  const clear = () => { setQuery(''); setSubject('All');setSavedOnly(false);setLevel('All');setLimit(12) }

  return (
    <section aria-labelledby="library-heading" className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <h2 id="library-heading" className="text-2xl font-black text-[#0A192F]">Browse the library</h2>
        <p className="text-sm font-medium text-slate-600" role="status">{resources.length} {resources.length === 1 ? 'resource' : 'resources'}</p>
      </div>
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]">
        <div className="min-w-0 space-y-2">
          <label htmlFor="ebook-search" className="text-sm font-semibold text-slate-700">Search textbooks &amp; guides</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-slate-400" aria-hidden="true" />
            <input id="ebook-search" type="search" value={query} onChange={e => {setQuery(e.target.value);setLimit(12)}} placeholder="e.g. physics or Python" className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-3 text-base text-slate-900" />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="ebook-subject" className="text-sm font-semibold text-slate-700">Subject</label>
          <select id="ebook-subject" value={subject} onChange={e => {setSubject(e.target.value as EbookSubject | 'All');setLimit(12)}} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-base text-slate-900">
            <option value="All">All subjects</option>
            {ebookSubjects.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <label className="block text-sm font-semibold">Study level<select className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-base text-slate-900" value={level} onChange={e=>{setLevel(e.target.value);setLimit(12)}}><option>All</option>{levels.map(l=><option key={l}>{l}</option>)}</select></label>{bookmarks&&<label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={savedOnly} disabled={!loaded} onChange={e=>{setSavedOnly(e.target.checked);setLimit(12)}}/> Saved books only</label>}
      </div>
      {storageError&&<p className="text-sm text-slate-600" role="alert">Browser storage is unavailable; bookmarks may not persist.</p>}
      {resources.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="font-bold text-[#0A192F]">No matching resources</p>
          <p className="mt-2 text-sm text-slate-600">Try a different search or subject.</p>
          <button type="button" onClick={clear} className="mt-4 rounded-xl bg-[#0A192F] px-4 py-2.5 text-sm font-bold text-white">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.slice(0,limit).map(resource => (
            <article key={resource.id} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <AcademicCardImage src={resource.image||academicImage(resource.subject)} className="mb-4 h-36 w-full rounded-xl object-cover"/><div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#B8212E]"><BookOpen className="h-5 w-5" aria-hidden="true" /></span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{resource.subject}</span>{bookmarks&&<button type="button" aria-label={(desk.saved.includes('book:'+resource.id)?'Unsave ':'Save ')+resource.title} aria-pressed={desk.saved.includes('book:'+resource.id)} disabled={!loaded} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-300 px-3 text-sm font-semibold disabled:opacity-40" onClick={()=>update(d=>toggleBookmark(d,'book:'+resource.id))}><Bookmark className={'h-4 w-4 '+(desk.saved.includes('book:'+resource.id)?'fill-current':'')}/>{desk.saved.includes('book:'+resource.id)?'Saved':'Save'}</button>}
              </div>
              <p className="text-xs font-semibold text-slate-500">{resource.publisher} · {resource.level}</p>
              <h3 className="mt-2 text-lg font-black leading-snug break-words text-[#0A192F]">{resource.title}</h3>
              <p className="mb-5 mt-3 text-sm leading-relaxed text-slate-600">{resource.description}</p>
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 rounded-xl bg-[#0A192F] px-4 py-3 text-sm font-bold text-white hover:bg-[#B8212E]" aria-label={`Open ${resource.title} at ${resource.publisher} (new tab)`}>
                Open resource <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      )}
      {resources.length>limit&&<button type="button" className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold" onClick={()=>setLimit(n=>n+12)}>Show more books</button>}
      {bookmarks&&<p className="text-xs text-slate-500">Saved books also appear in your study desk on this browser.</p>}
    </section>
  )
}
