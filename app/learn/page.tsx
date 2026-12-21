import Link from 'next/link'
import {learningMetadata} from '@/lib/cms/seo'
import LearningInstall from '@/components/cms/LearningInstall'
import { readPublishedCms } from '@/lib/cms/store'
export const dynamic='force-dynamic'
export async function generateMetadata(){return learningMetadata(await readPublishedCms(),'learn')}
export default async function LearnPage(){
  const settings=await readPublishedCms()
  return <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10"><h1 className="text-3xl font-black text-slate-900">Learning pages</h1><p className="text-slate-600">Browse educational guides and study resources.</p><LearningInstall/><p className="text-xs text-slate-500">This learning hub counts aggregate page visits without storing user identities.</p>
    <div className="grid gap-4 sm:grid-cols-2">{(settings?.pages||[]).map(p=><Link className="rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-md" href={'/learn/'+p.slug} key={p.id}><h2 className="text-xl font-bold" style={{color:settings?.accent}}>{p.title}</h2><p className="mt-2 text-sm text-slate-600">{p.description}</p></Link>)}</div>
    {!settings?.pages.length&&<div className="rounded-xl border border-dashed border-slate-300 p-5 text-slate-600">No custom learning pages are published yet.</div>}
    <div className="flex flex-wrap gap-4"><Link href="/ebooks" className="font-bold underline">E-books</Link><Link href="/study-practice" className="font-bold underline">Academic practice</Link></div>
  </div>
}
