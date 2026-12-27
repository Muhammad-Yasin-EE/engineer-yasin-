'use client'
import {academicPageChecks} from '@/lib/cms/academicQuality'
import type {CmsPage} from '@/lib/cms/model'
import {starterGuides} from '@/lib/data/basicGuides'
export default function AcademicQuality({page,pages}:{page:CmsPage;pages:CmsPage[]}){
 // Only the built-in general academic guide templates receive this check.
 if(!starterGuides.some(g=>g.id===page.id||g.slug===page.slug))return null
 const checks=academicPageChecks(page,[...pages,...starterGuides].map(p=>p.slug))
 return <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-4"><h3 className="font-bold text-slate-900">Academic guide quality check</h3><p className="text-xs text-slate-600">Local checks on this guide draft: missing descriptions, alternative text, duplicate destinations and internal guide links. External availability is not checked. Nothing is published automatically.</p>{checks.length?<ul className="list-disc space-y-1 pl-5 text-sm text-amber-900">{checks.map((c,i)=><li key={i}>{c.message}</li>)}</ul>:<p className="text-sm font-semibold text-emerald-700">No issues found by these checks.</p>}</section>
}
