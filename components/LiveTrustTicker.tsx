import Link from 'next/link'
import { ArrowRight, BookOpen, Brain, Clock, GraduationCap } from 'lucide-react'

/** Show real product capabilities rather than simulated counts and unverifiable testimonials. */
export default function LiveTrustTicker() {
  const modules = [
    { title: 'Timed mock exams', detail: 'Verbal, non-verbal and academic practice', icon: Clock, href: '/prep' },
    { title: 'ISSB preparation', detail: 'Psychology, GTO and interview exercises', icon: Brain, href: '/issb' },
    { title: 'Study resources', detail: 'Notes and e-book information', icon: BookOpen, href: '/ebooks' },
    { title: 'Scholarships', detail: 'Browse admission and funding opportunities', icon: GraduationCap, href: '/scholarships' },
  ]
  return <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Preparation resources">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {modules.map(({title,detail,icon:Icon,href}) => <Link key={href} href={href} className="flex min-w-0 flex-col gap-3 p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#B8212E]/50 shadow-sm hover:shadow-md transition">
        <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#B8212E]"><Icon size={21}/></span>
        <div className="space-y-1"><h2 className="text-base font-bold text-[#0A192F]">{title}</h2><p className="text-sm text-slate-600 leading-relaxed">{detail}</p></div>
        <ArrowRight className="mt-auto text-[#B8212E]" size={18}/>
      </Link>)}
    </div>
  </section>
}
