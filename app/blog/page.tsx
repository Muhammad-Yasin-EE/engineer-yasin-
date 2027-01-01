import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { editorialGuides } from '@/lib/data/editorialGuides'
import { getBlogIndex } from '@/lib/blog/publicPosts'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'Armed Forces Preparation Guides',
  description: 'Independent, original study guides for Pakistan Army, Navy, PAF and ISSB. Learn reasoning, test preparation and practical study routines.',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Armed Forces Preparation Guides', description: 'Original practical preparation guides for Pakistani candidates.', url: '/blog' },
}
export default async function BlogDirectoryPage() {
  const saved = await getBlogIndex()
  const posts = [...editorialGuides.map(g => ({ slug:g.slug,title:g.title,summary:g.summary,category:g.category,date:g.published })), ...saved.filter(p => !editorialGuides.some(g => g.slug === p.slug)).map(p => ({slug:p.slug,title:p.title,summary:p.summary,category:'Campus & preparation',date:p.created_at}))]
  return <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <header className="mb-8 max-w-3xl">
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0A192F]">Preparation guides</h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">Original learning resources for Army, Navy, Air Force and ISSB candidates. Start with your chosen entry or build a study routine.</p>
      <Link href="/practice" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-3 font-bold text-white">Try free original practice <ArrowRight size={17}/></Link>
    </header>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map(post => <article key={post.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-emerald-400">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700"><BookOpen size={17}/>{post.category}</div>
        <h2 className="text-lg font-black leading-snug text-[#0A192F]"><Link href={`/blog/${post.slug}`} prefetch={false}>{post.title}</Link></h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.summary}</p>
        <time className="mt-4 text-xs text-slate-500" dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Karachi'})}</time>
        <Link href={`/blog/${post.slug}`} prefetch={false} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#B8212E] hover:underline">Read guide <ArrowRight size={16}/></Link>
      </article>)}
    </div>
    <p className="mt-8 text-sm text-slate-600">Independent training material. Verify current recruitment dates and eligibility with official sources. <Link href="/about" className="font-bold hover:underline">Our editorial standards.</Link></p>
  </div>
}
