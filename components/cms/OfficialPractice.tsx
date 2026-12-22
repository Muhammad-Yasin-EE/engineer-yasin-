'use client'
import {useSiteCms} from './SiteCmsProvider'
import {academicImage,officialPracticeSources} from '@/lib/data/academicSources'
import {ExternalLink} from 'lucide-react'
export default function OfficialPractice(){
 const cms=useSiteCms();const sources=(cms?.officialTests??officialPracticeSources).filter(t=>!t.kind||t.kind==='practice')
 if(!sources.length)return null
 return <section className="space-y-4"><div><h2 className="text-2xl font-black text-slate-900">Official tests, sample papers &amp; syllabuses</h2><p className="mt-2 text-sm text-slate-600">Go directly to original exam providers. Sources include sample papers and syllabuses; our quizzes are independently written.</p></div><div className="grid gap-4 sm:grid-cols-2">{sources.map(s=><article key={s.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"><img src={s.image||academicImage(s.subject)} alt="" width={800} height={450} loading="lazy" className="h-36 w-full object-cover"/><div className="flex flex-1 flex-col gap-2 p-4"><p className="text-xs font-bold text-slate-500">{s.provider}</p><h3 className="font-bold text-slate-900">{s.title}</h3><p className="flex-1 text-sm text-slate-600">{s.description}</p>{s.checkedAt&&<p className="text-xs text-slate-500">Link checked {s.checkedAt}. Confirm current requirements.</p>}<a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center justify-between gap-2 rounded-xl bg-slate-900 p-3 text-sm font-semibold text-white">Open official source <ExternalLink className="h-4 w-4"/></a></div></article>)}</div></section>
}
