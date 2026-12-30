import Link from 'next/link'
import {academicMetadata,academicScholarshipCopy} from '@/lib/cms/academicSearch'
import ScholarshipCardsHome from '@/components/ScholarshipCardsHome'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata=academicMetadata('/scholarships',academicScholarshipCopy)

export default function ScholarshipsRootPage() {
  return <><div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6"><div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="min-w-0"><h2 className="text-lg font-bold">Scholarship deadline tracker</h2><p className="text-sm text-slate-600">Save general university funding programs and personal application deadlines.</p></div><Link href="/scholarships/tracker" className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white">Open tracker</Link></div></div><ScholarshipCardsHome /></>
}
