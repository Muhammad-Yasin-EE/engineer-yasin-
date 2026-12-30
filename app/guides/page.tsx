import {academicMetadata,academicGuideDirectoryCopy,studySkillsPath,studySkillsCopy} from '@/lib/cms/academicSearch'
import Link from 'next/link'
import AcademicTheme from '@/components/cms/AcademicTheme'
import {readPublishedCms} from '@/lib/cms/store'
import {learningPages} from '@/lib/data/basicGuides'
export const revalidate=60
export const metadata=academicMetadata('/guides',academicGuideDirectoryCopy)
export default async function Page(){
 const settings=await readPublishedCms();const pages=learningPages(settings?.pages)
 return <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6"><AcademicTheme><header className="mb-6 space-y-2"><Link href="/learn" className="text-sm font-semibold underline">Back to learning hub</Link><h1 className="text-3xl font-black sm:text-4xl">Academic learning guides</h1><p className="text-sm text-slate-600">Independent articles for study methods, coursework and discovering education funding.</p></header><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-xl font-bold">{studySkillsCopy.title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">{studySkillsCopy.description}</p><Link className="mt-4 inline-flex rounded-lg border border-slate-300 px-3 py-2 font-semibold" href={studySkillsPath}>Read study skills and worked examples</Link></article>{pages.map(p=><article key={p.id} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 [overflow-wrap:anywhere]"><h2 className="text-xl font-bold">{p.title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">{p.description}</p><Link className="mt-4 inline-flex rounded-lg border border-slate-300 px-3 py-2 font-semibold" href={'/learn/'+p.slug} prefetch={false}>Read guide</Link></article>)}</div></AcademicTheme></div>
}
