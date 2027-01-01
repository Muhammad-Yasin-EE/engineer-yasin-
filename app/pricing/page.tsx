import Link from 'next/link'
import { Check, MessageCircle, ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Preparation Plans', description: 'Compare the free and premium independent preparation plans and evaluation access.', alternates: { canonical: '/pricing' }, openGraph: { title: 'Preparation Plans', url: '/pricing' } }
const plans = [
  {name:'Free',amount:'0',period:'Basic access',features:['Timed mock practice','Study resources','Limited AI evaluations'], href:'/signup',cta:'Create account', featured:false},
  {name:'Weekly Pass',amount:'550',period:'7 days',features:['Unlimited plan evaluations','ISSB psychology and GTO practice','Interview preparation'],href:'https://wa.me/923116826552?text='+encodeURIComponent('Assalam o Alaikum! I would like details about the Weekly Pro Pass.'),cta:'Ask about weekly pass',featured:false},
  {name:'Monthly Pro',amount:'1,600',period:'30 days',features:['Unlimited plan evaluations','All weekly plan tools','Priority support'],href:'https://wa.me/923116826552?text='+encodeURIComponent('Assalam o Alaikum! I would like details about the Monthly Pro Pass.'),cta:'Ask about monthly pass',featured:true},
]
export default function PricingPage(){
  return <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
    <Link href="/prep" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600"><ArrowLeft size={16}/> Preparation hub</Link>
    <div className="max-w-2xl space-y-3"><h1 className="text-4xl sm:text-5xl font-bold text-[#0A192F]">Choose your preparation plan</h1><p className="text-slate-600 text-base">Start with free practice. Contact the portal for premium evaluation access; activation is verified manually.</p></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {plans.map(p=><section key={p.name} className={`flex flex-col rounded-3xl p-6 sm:p-7 border ${p.featured?'bg-[#0A192F] text-white border-[#0A192F]':'bg-white border-slate-200 text-[#0A192F]'} shadow-sm`}>
        <h2 className="font-bold text-xl">{p.name}</h2>
        <p className="text-3xl font-bold mt-5">PKR {p.amount}</p><p className={`text-sm mt-2 ${p.featured?'text-slate-300':'text-slate-500'}`}>{p.period}</p>
        <ul className="space-y-4 my-7 flex-1">{p.features.map(f=><li className="flex items-center gap-2 text-sm" key={f}><Check size={18} className={p.featured?'text-[#D4AF37]':'text-emerald-600'}/>{f}</li>)}</ul>
        {p.href.startsWith('/')?<Link href={p.href} className="text-center px-4 py-3 rounded-xl bg-slate-100 font-bold">{p.cta}</Link>:<a href={p.href} target="_blank" rel="noreferrer" className={`flex justify-center items-center gap-2 px-4 py-3 rounded-xl font-bold ${p.featured?'bg-[#D4AF37] text-[#0A192F]':'bg-[#B8212E] text-white'}`}><MessageCircle size={18}/>{p.cta}</a>}
      </section>)}
    </div>
  </main>
}
