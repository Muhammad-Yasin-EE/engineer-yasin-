import {academicImage,officialPracticeSources} from '@/lib/data/academicSources'
import LearningFeedback from '@/components/cms/LearningFeedback'
import {learningMetadata} from '@/lib/cms/seo'
import LearningInstall from '@/components/cms/LearningInstall'
import StudyDesk from '@/components/cms/StudyDesk'
import {readPublishedCms} from '@/lib/cms/store'
import {defaultSettings} from '@/lib/cms/model'
import {defaultDesk,type DeskResource} from '@/lib/cms/studyDesk'
export const dynamic='force-dynamic'
export async function generateMetadata(){return learningMetadata(await readPublishedCms(),'learn')}
export default async function LearnPage({searchParams}:{searchParams:Promise<{q?:string|string[]}>}){
  const query=(await searchParams).q;const initialQuery=typeof query==='string'?query.slice(0,140):''
  const settings=await readPublishedCms()||defaultSettings()
  const resources:DeskResource[]=[
    ...(settings.officialTests??officialPracticeSources).map(t=>({id:'source:'+t.id,title:t.title,description:t.description,category:t.subject,source:t.provider,href:t.url,external:true,image:t.image||academicImage(t.subject)})),
    ...settings.pages.map(p=>({id:'page:'+p.id,title:p.title,description:p.description,category:'Learning guides',source:settings.brandName,href:'/learn/'+p.slug})),
    {id:'tool:ebooks',title:settings.ebookTitle,description:settings.ebookIntro,category:'Study tools',source:settings.brandName,href:'/ebooks'},
    {id:'tool:practice',title:settings.practiceTitle,description:settings.practiceIntro,category:'Study tools',source:settings.brandName,href:'/study-practice'},
    ...settings.ebooks.map(e=>({id:'book:'+e.id,title:e.title,description:e.description,category:e.subject,source:e.publisher+' · '+e.level,href:e.url,external:true,image:e.image||academicImage(e.subject)})),
  ]
  return <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:py-10"><header><h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Learning hub</h1><p className="mt-2 text-slate-600">Explore learning guides, open textbooks and academic practice.</p></header><StudyDesk settings={settings.desk||defaultDesk()} resources={resources} questions={settings.questions} initialQuery={initialQuery}/><LearningInstall/><LearningFeedback section="learn"/><p className="text-xs text-slate-500">This learning hub counts aggregate page visits without storing user identities.</p></div>
}
