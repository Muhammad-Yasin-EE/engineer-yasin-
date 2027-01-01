import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Shield, ArrowRight } from 'lucide-react'
import { militaryEquivalentRanks } from '@/lib/data/issbPrepData'

const branches = {
  army: { title: 'Pakistan Army', key: 'army' },
  navy: { title: 'Pakistan Navy', key: 'navy' },
  paf: { title: 'Pakistan Air Force', key: 'airForce' },
} as const

export async function generateMetadata({ params }: { params: Promise<{branch:string}> }) {
  const { branch: requested } = await params
  const branch = ({ 'pak-army': 'army', 'pak-navy': 'navy', 'pak-paf': 'paf' } as Record<string, string>)[requested] ?? requested
  const info = branches[branch as keyof typeof branches]
  if (!info) return { robots: { index: false, follow: false } }
  const title = `${info.title} Officer Ranks`
  const description = `Review ${info.title} commissioned officer ranks for general knowledge and independent selection preparation.`
  return { title, description, alternates: { canonical: `/ranks/${branch}` }, openGraph: { title, description, url: `/ranks/${branch}` } }
}

export default async function BranchRanks({params}: {params: Promise<{branch:string}>}) {
  const {branch: requestedBranch} = await params
  const legacyBranches: Record<string, string> = { 'pak-army': 'army', 'pak-navy': 'navy', 'pak-paf': 'paf' }
  const branch = Object.prototype.hasOwnProperty.call(legacyBranches, requestedBranch) ? legacyBranches[requestedBranch] : requestedBranch
  if (!Object.prototype.hasOwnProperty.call(branches, branch)) notFound()
  const selected = branches[branch as keyof typeof branches]
  return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
    <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-600 font-semibold"><ArrowLeft size={16}/> Home</Link>
    <header className="bg-[#0A192F] text-white rounded-3xl p-6 sm:p-10">
      <Shield className="text-[#D4AF37] mb-4" size={32}/>
      <h1 className="text-3xl sm:text-5xl font-bold">{selected.title} ranks</h1>
      <p className="text-slate-300 mt-3 max-w-xl">Commissioned officer rank reference for military general knowledge and ISSB interview practice.</p>
    </header>
    <nav className="flex flex-wrap gap-2" aria-label="Service branches">
      {Object.entries(branches).map(([slug,info]) => <Link href={`/ranks/${slug}`} key={slug} aria-current={slug===branch?'page':undefined} className={`px-4 py-2 rounded-xl font-semibold text-sm border ${slug===branch?'bg-[#B8212E] text-white border-[#B8212E]':'bg-white text-slate-700 border-slate-200 hover:border-[#B8212E]'}`}>{info.title}</Link>)}
    </nav>
    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
      <table className="w-full text-left text-sm sm:text-base">
        <thead className="bg-slate-100"><tr><th scope="col" className="p-4">Officer rank</th><th scope="col" className="p-4">Insignia / level</th></tr></thead>
        <tbody>{militaryEquivalentRanks.map((entry,i)=><tr key={i} className="border-t border-slate-200"><td className="p-4 font-bold text-slate-900">{entry[selected.key]}</td><td className="p-4 text-slate-600">{entry.stars}</td></tr>)}</tbody>
      </table>
    </div>
    <Link href="/issb/ranks" className="inline-flex items-center gap-2 text-[#B8212E] font-bold">Compare all three branches <ArrowRight size={18}/></Link>
  </main>
}
