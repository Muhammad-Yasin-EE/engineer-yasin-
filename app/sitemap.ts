import type { MetadataRoute } from 'next'
import { brand } from '@/lib/data/brand'
import { armedForcesData } from '@/lib/data/armedForcesData'

export const dynamic = 'force-dynamic'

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
  ]

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: brand.site + p,
  }))

  for (const [slug, info] of Object.entries(armedForcesData)) {
    if (info.branchSlug) {
      entries.push({ url: `${brand.site}/${info.branchSlug}/${slug}` })
    }
  }

  return entries
}
