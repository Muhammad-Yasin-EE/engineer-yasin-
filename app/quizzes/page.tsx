import Link from 'next/link'
import Image from 'next/image'
import { createPublicClient } from '@/lib/supabase/public'
import { ArrowLeft, ArrowRight, Shield, Anchor, Plane, Brain } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Armed Forces Mock Tests', description: 'Explore practice quizzes for Pakistan Army, Navy, PAF and ISSB.', alternates: { canonical: '/quizzes' } }

export default async function QuizzesHubPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const rawQuery = (await searchParams).q
  const query = typeof rawQuery === 'string' ? rawQuery.trim().slice(0, 100) : ''
  let results: { id: string; title: string; category?: string; is_paid?: boolean; price?: number }[] = []
  let searchFailed = false

  if (query) {
    const { data, error } = await createPublicClient()
      .from('quizzes')
      .select('id,title,category,is_paid,price')
      .ilike('title', `%${query.replace(/[\%_]/g, '')}%`)
      .limit(50)
    searchFailed = !!error
    results = data || []
  }

  const categories = [
    {
      id: 'army',
      title: 'PAKISTAN ARMY',
      desc: 'PMA Long Course, TCC, LCC, AFNS, DSSC & Soldier academic, verbal & non-verbal mock tests.',
      icon: Shield,
      bgClass: 'bg-emerald-50 hover:bg-emerald-100',
      textClass: 'text-emerald-700',
      borderClass: 'border-emerald-200 hover:border-emerald-400',
      href: '/quizzes/army',
      imageUrl: '/images/cards-v2/branch-army.webp',
    },
    {
      id: 'navy',
      title: 'PAKISTAN NAVY',
      desc: 'PN Cadet, SSC, Marines, Sailor & PNEC academic, verbal and non-verbal screening tests.',
      icon: Anchor,
      bgClass: 'bg-indigo-50 hover:bg-indigo-100',
      textClass: 'text-indigo-700',
      borderClass: 'border-indigo-200 hover:border-indigo-400',
      href: '/quizzes/navy',
      imageUrl: '/images/cards-v2/branch-navy.webp',
    },
    {
      id: 'paf',
      title: 'PAKISTAN AIR FORCE',
      desc: 'GD Pilot, Aero Eng, Air Defence, Admin, IT & Airmen spatial, academic and technical mock exams.',
      icon: Plane,
      bgClass: 'bg-sky-50 hover:bg-sky-100',
      textClass: 'text-sky-700',
      borderClass: 'border-sky-200 hover:border-sky-400',
      href: '/quizzes/paf',
      imageUrl: '/images/cards-v2/branch-paf.webp',
    },
    {
      id: 'issb',
      title: 'ISSB PSYCHOLOGICAL',
      desc: 'Word Association (WAT), Sentence Completion (SCT), SRT, TAT & Mechanical Aptitude screening.',
      icon: Brain,
      bgClass: 'bg-purple-50 hover:bg-purple-100',
      textClass: 'text-purple-700',
      borderClass: 'border-purple-200 hover:border-purple-400',
      href: '/issb',
      imageUrl: '/images/issb-psychology.jpg',
    },
  ]

  return (
    <div className="bg-slate-50 min-h-screen py-12 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Header */}
        <div className="flex flex-col items-start gap-3 border-b border-gray-200 pb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-gray-500 hover:text-[#B8212E] transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <span className="px-3 py-1 rounded-full bg-[#0A192F] text-[#D4AF37] font-black text-xs uppercase tracking-wider">
            Armed Forces Exam Vault
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A192F] tracking-tight uppercase">
            Select Your Force
          </h1>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl font-medium">
            Choose Army, Navy, PAF, or ISSB to access preliminary academic, verbal, and non-verbal timed mock tests.
          </p>
        </div>

        <form action="/quizzes" className="flex gap-2 flex-wrap">
          <label className="sr-only" htmlFor="quiz-search">
            Search quizzes
          </label>
          <input
            id="quiz-search"
            name="q"
            defaultValue={query}
            placeholder="Search Armed Forces mock tests (e.g. PMA, GD Pilot, PN Cadet)..."
            className="flex-1 min-w-[12rem] border border-slate-300 px-4 py-3 rounded-xl bg-white text-slate-900"
          />
          <button type="submit" className="px-5 py-3 bg-[#B8212E] hover:bg-[#961A25] text-white rounded-xl font-bold">
            Search
          </button>
        </form>

        {query && (
          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#0A192F]">
              Results for &ldquo;{query}&rdquo;
            </h2>
            {searchFailed ? (
              <p className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">
                Could not search quizzes right now. Please try again.
              </p>
            ) : results.length === 0 ? (
              <p className="rounded-xl bg-white border border-slate-200 p-6 text-sm text-slate-500">
                No mock tests matched your search.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((q) => (
                  <Link
                    key={q.id}
                    href={`/prep/quiz/${q.id}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#B8212E] hover:shadow-md transition-all flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-slate-500 uppercase">{q.category || 'Forces'}</span>
                      <span className={q.is_paid ? 'text-[#B8212E]' : 'text-emerald-700'}>
                        {q.is_paid ? `PKR ${q.price}` : 'FREE'}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0A192F]">{q.title}</h3>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#B8212E]">
                      Open Test <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group rounded-3xl border-2 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center transition-all shadow-sm hover:shadow-xl ${cat.bgClass} ${cat.borderClass}`}
              >
                <div className="relative h-40 w-full sm:h-28 sm:w-36 shrink-0 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 639px) 100vw, 144px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mb-1 ${cat.textClass}`}>
                    <Icon className="h-4 w-4" />
                    Mock Battery
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A192F]">{cat.title}</h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{cat.desc}</p>
                  <span className={`mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider ${cat.textClass}`}>
                    Start Practicing <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
