import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { editorialGuides, getEditorialGuide } from '@/lib/data/editorialGuides'
import { getBlogPost } from '@/lib/blog/publicPosts'
import { brand } from '@/lib/data/brand'

export const revalidate = 300
type Props = { params: Promise<{slug:string}> }

export function generateStaticParams() { return editorialGuides.map(g => ({slug:g.slug})) }

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug} = await params
  const post = getEditorialGuide(slug) || await getBlogPost(slug)
  if (!post) return {title:'Guide not found',robots:{index:false,follow:false}}
  const description = post.summary || 'Independent preparation guide for Pakistani armed forces candidates.'
  return {title:post.title,description,alternates:{canonical:`/blog/${slug}`},openGraph:{title:post.title,description,url:`/blog/${slug}`,type:'article'}}
}

export default async function BlogPostPage({params}:Props) {
  const {slug} = await params
  const guide = getEditorialGuide(slug)
  const post = guide ? null : await getBlogPost(slug)
  if (!guide && !post) notFound()
  const title = guide?.title ?? post!.title
  const summary = guide?.summary ?? post?.summary
  const date = guide?.published ?? post!.created_at
  const author = guide ? 'Engineer Yasin Editorial' : brand.name
  const url = brand.site + '/blog/' + slug
  const jsonLd = {'@context':'https://schema.org','@graph':[
    {'@type':'Article',headline:title,description:summary,datePublished:date,mainEntityOfPage:url,author:{'@type':'Organization',name:author,url:brand.site+'/about'},publisher:{'@type':'Organization',name:brand.name,logo:{'@type':'ImageObject',url:brand.site+brand.logoLockup}}},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:brand.site},{'@type':'ListItem',position:2,name:'Preparation guides',item:brand.site+'/blog'},{'@type':'ListItem',position:3,name:title,item:url}]}
  ]}
  return <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}}/>
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500"><Link href="/">Home</Link><span>›</span><Link href="/blog" className="font-semibold text-[#B8212E]">Preparation guides</Link><span>›</span><span aria-current="page">{guide?.category ?? 'Article'}</span></nav>
    <header className="mt-7 border-b border-slate-200 pb-6">
      <h1 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight text-[#0A192F]">{title}</h1>
      {summary && <p className="mt-4 text-lg leading-relaxed text-slate-600">{summary}</p>}
      <p className="mt-4 text-xs font-semibold text-slate-500">{author} · <time dateTime={date}>{new Date(date).toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Karachi'})}</time></p>
    </header>
    {guide ? <div className="mt-8 space-y-7">
      {guide.sections.map(section => <section key={section.heading}><h2 className="text-xl sm:text-2xl font-black text-[#0A192F]">{section.heading}</h2><p className="mt-3 text-base leading-relaxed text-slate-700">{section.body}</p></section>)}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-black text-[#0A192F]">Continue learning & official sources</h2>
        <ul className="mt-4 space-y-3">{guide.links.map(link => <li key={link.href}>{link.href.startsWith('/') ? <Link href={link.href} className="font-semibold text-[#B8212E] hover:underline">{link.label}</Link> : <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#B8212E] hover:underline">{link.label} ↗</a>}</li>)}</ul>
      </section>
    </div> : <div className="mt-8 space-y-6">
      {post?.cover_url && !post.cover_url.includes('placeholder') && <img src={post.cover_url} alt={title} width={1200} height={630} loading="lazy" decoding="async" className="w-full rounded-2xl object-contain"/>}
      <p className="whitespace-pre-line text-base leading-relaxed text-slate-700">{post?.content}</p>
    </div>}
    <div className="mt-8 rounded-2xl bg-[#0A192F] p-6 text-white">
      <h2 className="text-xl font-black">Put what you learned into practice</h2>
      <p className="mt-2 text-sm text-slate-300">Original questions, instant explanations, no account needed.</p>
      <Link href="/practice" className="mt-4 inline-flex rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-[#0A192F]">Start free practice</Link>
    </div>
    <p className="mt-6 text-xs leading-relaxed text-slate-500">Engineer Yasin is an independent preparation platform. Always verify current selection requirements and dates through official recruitment sources.</p>
  </article>
}
