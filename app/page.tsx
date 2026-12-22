import type {Metadata} from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BookOpen, ClipboardCheck, GraduationCap, LibraryBig, NotebookPen, Compass, CheckCircle2, ExternalLink } from 'lucide-react'
import {readPublishedCms} from '@/lib/cms/store'
import {defaultSettings} from '@/lib/cms/model'
import {brand} from '@/lib/data/brand'
import {academicImage,officialPracticeSources} from '@/lib/data/academicSources'
import {Blocks} from '@/components/cms/Blocks'
export const revalidate=60
export const metadata:Metadata={verification:{google:"iaU2_Hp5hUN7HFHWjHeg2ygoKEehwU8jb9-0HTDpIU8"},title:{absolute:'Engineer Yasin | Pakistan Academic Preparation & Learning Hub'},description:brand.description,alternates:{canonical:'/'},openGraph:{title:'Engineer Yasin | Academic Preparation Hub',description:brand.description,url:'/',images:[{url:'/images/academic/classroom.webp',alt:'An academic classroom'}]}}
const categories=[
 {title:'Practice tests',description:'Build confidence with original subject quizzes and timed mixed mocks.',href:'/study-practice',image:academicImage('Mathematics'),icon:ClipboardCheck},
 {title:'University admissions',description:'Find official university and test-provider information in one place.',href:'/admissions',image:academicImage('Learning guides'),icon:GraduationCap},
 {title:'Scholarships',description:'Explore education funding and check original provider notices.',href:'/scholarships',image:academicImage('Study tools'),icon:Compass},
 {title:'Open e-books',description:'Read textbooks and course material from original publishers.',href:'/ebooks',image:academicImage('Science'),icon:LibraryBig},
 {title:'Study workspace',description:'Create checklists, save resources, and revise with flashcards.',href:'/learn',image:academicImage('Programming'),icon:NotebookPen},
 {title:'Learning guides',description:'Learn practical methods for studying, solving problems and preparing applications.',href:'/guides',image:academicImage('Engineering'),icon:BookOpen}
]
export default async function Home(){
 const s=await readPublishedCms()||defaultSettings()
 const sources=s.officialTests??officialPracticeSources
 const questions=Object.values(s.questions).reduce((n,q)=>n+q.length,0)
 const featureSources=sources.filter(t=>t.kind==='admissions'||t.kind==='scholarship').slice(0,3)
 return <div className="min-w-0 bg-slate-50">
  <section className="relative isolate overflow-hidden bg-[#092b31] text-white">
   <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
    <div className="min-w-0">
     <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-teal-200"><span className="h-2 w-2 rounded-full bg-teal-300"/>{s.tagline||brand.tagline}</p>
     <h1 className="max-w-3xl break-words text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{s.homeTitle=== 'Explore learning resources'?brand.title:s.homeTitle||brand.title}</h1>
     <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{s.homeText==='Find free academic guides and practice questions.'?brand.description:s.homeText||brand.description}</p>
     <div className="mt-7 flex flex-wrap gap-3"><Link href="/study-practice" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-bold text-[#092b31] hover:bg-teal-200">Start practicing <ArrowRight size={19}/></Link><Link href="/learn" className="inline-flex min-h-12 items-center rounded-xl border border-teal-200/40 px-5 py-3 font-semibold text-white hover:bg-white/10">Explore resources</Link></div>
     <p className="mt-6 flex gap-2 text-sm text-teal-100"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0"/>Independent learning platform · No account required for free practice</p>
    </div>
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/15 bg-teal-950 shadow-2xl">
      <Image src="/images/academic/classroom.webp" alt="A bright college classroom" width={800} height={450} priority sizes="(max-width:1023px) 100vw, 42vw" className="aspect-[16/10] w-full object-cover"/>
      <div className="grid grid-cols-3 divide-x divide-white/15 bg-[#103c42] p-3 text-center sm:p-5">{[{n:questions,label:'Original MCQs'},{n:s.ebooks.length,label:'Open resources'},{n:sources.length,label:'Official links'}].map(x=><div className="min-w-0 px-1" key={x.label}><p className="text-xl font-black tabular-nums text-teal-200 sm:text-3xl">{x.n}</p><p className="mt-1 text-[11px] leading-tight text-slate-200 sm:text-xs">{x.label}</p></div>)}</div>
    </div>
   </div>
  </section>
  <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
    <div className="mb-6"><h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">What do you want to study today?</h2><p className="mt-2 text-slate-600">Choose a resource to start learning.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map(({title,description,href,image,icon:Icon})=><Link key={href} href={href} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-teal-500 hover:shadow-md">
      <div className="relative h-36 overflow-hidden bg-slate-100"><Image src={image} alt="" fill sizes="(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-105"/></div>
      <div className="flex flex-1 flex-col p-5"><div className="mb-2 flex items-center gap-2 text-teal-800"><Icon className="h-5 w-5 shrink-0"/><h3 className="text-lg font-bold text-slate-900">{title}</h3></div><p className="flex-1 text-sm leading-relaxed text-slate-600">{description}</p><span className="mt-4 flex items-center gap-2 text-sm font-bold text-teal-800">Explore <ArrowRight size={17}/></span></div>
    </Link>)}</div>
  </section>
  {featureSources.length>0&&<section className="border-y border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-4 py-9 sm:px-8"><div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-2xl font-black text-slate-900">Official education links</h2><p className="mt-1 text-sm text-slate-600">Check the provider for current admissions and funding information.</p></div><Link href="/admissions" className="font-bold text-teal-800 hover:underline">View directory</Link></div><div className="mt-5 grid gap-3 md:grid-cols-3">{featureSources.map(t=><a key={t.id} href={t.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-200 p-4 hover:border-teal-500"><p className="text-xs font-semibold text-slate-500">{t.provider}</p><h3 className="mt-1 flex items-center gap-2 font-bold">{t.title}<ExternalLink className="ml-auto h-4 w-4 shrink-0 text-teal-800"/></h3></a>)}</div></div></section>}
  <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8">{s.pages.length>0&&<><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-2xl font-black">Learning guides</h2><Link href="/guides" className="text-sm font-bold text-teal-800 hover:underline">All guides</Link></div><div className="mt-4 grid gap-4 md:grid-cols-3">{s.pages.slice(0,3).map(p=><Link className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-500" key={p.id} href={'/learn/'+p.slug}><h3 className="font-bold text-slate-900">{p.title}</h3><p className="mt-2 text-sm text-slate-600">{p.description}</p></Link>)}</div></>}
   {s.showEducationHome&&s.homeBlocks.length>0&&<div className="mt-6 rounded-xl border bg-white p-5"><Blocks blocks={s.homeBlocks} accent={s.accent}/></div>}
   <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-teal-50 p-5 sm:flex-row sm:items-center sm:p-7"><div><h2 className="text-xl font-bold text-teal-950">Help us improve this learning hub</h2><p className="mt-1 text-sm text-teal-900">Report an inaccurate resource, suggest a new topic, or rate your experience.</p></div><Link href="/learn#feedback" className="shrink-0 rounded-xl bg-teal-800 px-5 py-3 font-bold text-white">Share feedback</Link></div>
  </section>
 </div>
}
