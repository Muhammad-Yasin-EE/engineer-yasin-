import type { MetadataRoute } from 'next'
import { brand } from '@/lib/data/brand'
import { armedForcesData } from '@/lib/data/armedForcesData'
import { editorialGuides } from '@/lib/data/editorialGuides'
import { getBlogIndex } from '@/lib/blog/publicPosts'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    '',
    '/army',
    '/navy',
    '/paf',
    '/issb',
    '/issb/psychologist',
    '/issb/gto',
    '/issb/deputy',
    '/issb/mock-exam',
    '/issb/ranks',
    '/issb/coaching',
    '/prep',
    '/prep/armed-forces',
    '/quizzes',
    '/quizzes/army',
    '/quizzes/navy',
    '/quizzes/paf',
    '/flashcards',
    '/study-planner',
    '/leaderboard',
    '/pricing',
    '/ranks/army',
    '/ranks/navy',
    '/ranks/paf',
    '/centers/army',
    '/centers/navy',
    '/centers/paf',
    '/about',
    '/blog',
    '/practice',
  ]

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: brand.site + p,
  }))

  for (const [slug, info] of Object.entries(armedForcesData)) {
    if (info.branchSlug) {
      entries.push({ url: `${brand.site}/${info.branchSlug}/${slug}` })
    }
  }

  for (const guide of editorialGuides) entries.push({ url: brand.site + '/blog/' + guide.slug, lastModified: guide.published })
  for (const post of await getBlogIndex()) if (!editorialGuides.some(g => g.slug === post.slug)) entries.push({ url: brand.site + '/blog/' + encodeURIComponent(post.slug), lastModified: post.created_at })
  return Array.from(new Map(entries.map(entry => [entry.url, entry])).values())
}
