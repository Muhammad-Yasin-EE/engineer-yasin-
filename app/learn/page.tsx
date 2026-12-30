import Link from 'next/link'
import AcademicTheme from '@/components/cms/AcademicTheme'
import {learningPages} from '@/lib/data/basicGuides'
import {academicImage,officialPracticeSources} from '@/lib/data/academicSources'
import LearningFeedback from '@/components/cms/LearningFeedback'
import {learningMetadata} from '@/lib/cms/seo'
import LearningInstall from '@/components/cms/LearningInstall'
import StudyDesk from '@/components/cms/StudyDesk'
import OfflineGuides from '@/components/cms/OfflineGuides'
import {readPublishedCms} from '@/lib/cms/store'
import {defaultSettings} from '@/lib/cms/model'
import {defaultDesk,type DeskResource} from '@/lib/cms/studyDesk'
export const dynamic='force-dynamic'
export async function generateMetadata(){return learningMetadata(await readPublishedCms(),'learn')}
export default async function LearnPage(){
  const settings=await readPublishedCms()||defaultSettings()
  const resources:DeskResource[]=[
    ...(settings.officialTests??officialPracticeSources).map(t=>({id:'source:'+t.id,title:t.title,description:t.description,category:t.subject,source:t.provider,href:t.url,external:true,image:t.image||academicImage(t.subject)})),
    ...learningPages(settings.pages).map(p=>({id:'page:'+p.id,title:p.title,description:p.description,category:'Learning guides',source:settings.brandName,href:'/learn/'+p.slug})),
    {id:'tool:ebooks',title:settings.ebookTitle,description:settings.ebookIntro,category:'Study tools',source:settings.brandName,href:'/ebooks'},
    {id:'tool:practice',title:settings.practiceTitle,description:settings.practiceIntro,category:'Study tools',source:settings.brandName,href:'/study-practice'},
    ...settings.ebooks.map(e=>({id:'book:'+e.id,title:e.title,description:e.description,category:e.subject,source:e.publisher+' · '+e.level,href:e.url,external:true,image:e.image||academicImage(e.subject)})),
  ]
  return <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:py-10"><AcademicTheme><header><h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Learning hub</h1><p className="mt-2 text-slate-600">Explore open textbooks, academic practice, study guides and a personal study desk.</p><div className="mt-4 flex flex-wrap gap-3"><Link className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold" href="/guides">Academic guides</Link><Link className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold" href="/learn/resources/study-skills">Study skills and worked examples</Link><Link className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold" href="/ebooks">Free academic e-books</Link><Link className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold" href="/study-practice">Academic practice questions</Link><Link className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold" href="/scholarships/tracker">Scholarship tracker</Link></div></header><LearningInstall/><StudyDesk settings={settings.desk||defaultDesk()} resources={resources} questions={settings.questions}/><OfflineGuides/><LearningFeedback section="learn"/><p className="text-xs text-slate-500">Optional academic page-view counters are disabled by default. <Link href="/account/privacy" className="underline">Privacy and study data settings</Link></p></AcademicTheme></div>
}
