import type { Metadata } from 'next'
import Link from 'next/link'
import FreePractice from '@/components/FreePractice'
import { originalPractice } from '@/lib/data/originalPractice'

export const metadata: Metadata = {
  title: 'Free Original Armed Forces Skills Practice',
  description: 'Practise original verbal, numerical and English questions with answer explanations. Free, independent practice for Pakistani candidates.',
  alternates: { canonical: '/practice' },
}
export default function PracticePage() {
  return <div className="mx-auto w-full max-w-3xl px-4 py-9 sm:px-6 sm:py-12">
    <header className="mb-7">
      <Link href="/prep" className="text-sm font-bold text-[#B8212E] hover:underline">← Initial test hub</Link>
      <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-[#0A192F]">Free skills practice</h1>
      <p className="mt-3 leading-relaxed text-slate-600">{originalPractice.length} independently written questions with full answer explanations. No account, payment or AI request needed.</p>
      <p className="mt-2 text-xs text-slate-500">Training exercises, not official or recalled exam questions. Actual exam formats may vary.</p>
    </header>
    <FreePractice />
    <p className="mt-7 text-sm text-slate-600">Need help building a routine? <Link href="/blog/thirty-day-study-plan" className="font-bold text-[#B8212E] hover:underline">Read the 30-day study plan.</Link></p>
  </div>
}
