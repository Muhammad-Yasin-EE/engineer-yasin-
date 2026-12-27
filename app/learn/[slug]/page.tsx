import {learningPages} from '@/lib/data/basicGuides'
import {defaultSettings} from '@/lib/cms/model'
import AcademicTheme from '@/components/cms/AcademicTheme'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { readPublishedCms } from '@/lib/cms/store'
import { PageCanvas } from '@/components/cms/Blocks'
import Link from 'next/link'
export const dynamic='force-dynamic'
const load=cache(async()=>await readPublishedCms()||defaultSettings())
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const s=await load();const p=learningPages(s.pages).find(p=>p.slug===slug)
  return p?{title:p.seoTitle||p.title,description:p.description,alternates:{canonical:'/learn/'+p.slug},robots:{index:!p.noIndex,follow:!p.noIndex},openGraph:{title:p.seoTitle||p.title,description:p.description,url:'/learn/'+p.slug,type:'article'},manifest:'/learning-app.webmanifest'}:{title:'Page not found',robots:{index:false,follow:false}}
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const settings=await load();const p=learningPages(settings.pages).find(p=>p.slug===slug)
  if(!p||!settings)notFound()
  return <div className="mx-auto w-full max-w-5xl px-4 py-8"><AcademicTheme><Link href="/guides" className="text-sm font-semibold underline">Back to academic guides</Link><div className="mt-4 rounded-2xl border border-slate-200 bg-white"><PageCanvas page={p} accent={settings.accent}/></div></AcademicTheme></div>
}
