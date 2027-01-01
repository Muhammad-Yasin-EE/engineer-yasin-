import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, Target, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Engineer Yasin',
  description:
    'Independent preparation platform dedicated to Pakistan Army, Pakistan Navy, Pakistan Air Force initial screening tests and ISSB.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-4xl space-y-8 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#0A192F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#D4AF37]">
          <Shield className="h-3.5 w-3.5" /> Independent Prep Platform
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0A192F]">
          About Engineer Yasin
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-slate-600">
          Engineer Yasin is a dedicated preparation platform focused exclusively on helping Pakistani candidates prepare for <strong className="text-[#0A192F]">Pakistan Army, Pakistan Navy, Pakistan Air Force</strong> initial screening tests and the <strong className="text-[#0A192F]">Inter Services Selection Board (ISSB)</strong>.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Initial Screening',
            desc: 'Timed Verbal (84 MCQs), Non-Verbal diagram puzzles (64 MCQs), and Forces-specific Academic tests (50 MCQs).',
          },
          {
            title: 'ISSB Master Suite',
            desc: 'Practice simulators for Psychologist tests (WAT, SCT, SRT, TAT), GTO tasks (GD, GPE, PGT, CT) and DP interviews.',
          },
          {
            title: 'Candidate Tools',
            desc: 'Selection center directories, rank guides, ISSB flashcards, and custom countdown study planners.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <Target className="h-5 w-5 text-[#B8212E] mb-2" />
            <h2 className="font-bold text-[#0A192F]">{item.title}</h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-xl font-black text-[#0A192F]">Standards &amp; Disclaimer</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          {[
            'Practice material is intended for training; original editorial guides and the free skills practice are not official or recalled examination papers.',
            'This platform is not officially affiliated with Pakistan Army, Pakistan Navy, Pakistan Air Force, or ISSB.',
            'Always verify official registration dates, eligibility criteria, and roll number slips on the respective official Armed Forces websites.',
          ].map((line) => (
            <li key={line} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-xl font-black text-[#0A192F]">Editorial standards</h2>
        <p className="text-sm leading-relaxed text-slate-700">We publish original practice explanations, label simulations as practice rather than actual exams, and link to official recruitment sources for changing requirements. We do not guarantee selection or claim access to confidential test papers.</p>
        <Link href="/blog" className="inline-flex text-sm font-bold text-[#B8212E] hover:underline">Read the preparation guides</Link>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/prep"
          className="inline-flex items-center gap-2 rounded-xl bg-[#B8212E] px-5 py-3 text-sm font-bold text-white hover:bg-[#961A25]"
        >
          Start Initial Test Prep <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/issb"
          className="inline-flex items-center gap-2 rounded-xl border border-[#0A192F] px-5 py-3 text-sm font-bold text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition-colors"
        >
          Explore ISSB Hub
        </Link>
      </div>
    </article>
  )
}
