import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, BookOpen } from 'lucide-react'
import EbookLibrary from '@/components/EbookLibrary'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Free E-Books & Study Resources',
  description: 'Browse free textbooks, lecture notes and learning guides for mathematics, science, English, programming and engineering, with links to their original publishers.',
  alternates: { canonical: '/ebooks' },
  openGraph: {
    title: 'Free E-Books & Study Resources | Engineer Yasin',
    description: 'A curated directory of open academic textbooks and study guides.',
    url: '/ebooks',
  },
}

export default function EbooksPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#B8212E]">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
      </Link>
      <header className="rounded-3xl bg-[#0A192F] p-6 text-white shadow-lg sm:p-10">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Free E-Books &amp; Study Resources</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          Find open textbooks, lecture notes and programming guides for school, college and university study.
          Every resource links to its original publisher, so you can read online or download where available.
        </p>
      </header>
      <EbookLibrary />
      <aside className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">
        These resources are independently published. They supplement your course syllabus and are not official local board past papers.
        We link to the source rather than re-uploading someone else’s books.
      </aside>
    </div>
  )
}
