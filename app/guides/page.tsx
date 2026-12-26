import type {Metadata} from 'next'
import Link from 'next/link'
import {BookOpen,ArrowRight} from 'lucide-react'
import {readPublishedCms} from '@/lib/cms/store'
import {defaultSettings} from '@/lib/cms/model'
export const revalidate=60
export const metadata:Metadata={title:'Learning Guides for Pakistani Students',description:'Original guides on academic revision, university applications, mathematics, English and scholarships.',alternates:{canonical:'/guides'}}
export default async function Guides(){
 const s=await readPublishedCms()||defaultSettings()
 return <div className="mx-auto max-w-6xl w-full px-4 py-10 sm:px-8"><header className="mb-7"><h1 className="text-3xl font-black tracking-tight sm:text-4xl">Learning guides</h1><p className="mt-3 max-w-2xl text-slate-600">Practical, independently written articles for planning your studies, understanding concepts and preparing university applications.</p></header><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.pages.map(p=><article key={p.id} className="flex min-w-0 flex-col [overflow-wrap:anywhere] rounded-2xl border border-slate-200 bg-white p-5"><BookOpen className="mb-4 h-6 w-6 text-teal-800"/><h2 className="text-lg font-black">{p.title}</h2><p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p><Link className="mt-5 flex flex-wrap items-center gap-2 font-semibold text-teal-800" prefetch={false} href={'/learn/'+p.slug}>Read guide <ArrowRight size={18}/></Link></article>)}</div>{!s.pages.length&&<p className="rounded-xl border bg-white p-4">New guides will appear here when published.</p>}</div>
}
