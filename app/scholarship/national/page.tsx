import type { Metadata } from 'next'
import NationalScholarshipsPage from '@/components/NationalScholarshipsPage'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'NATIONAL SCHOLARSHIPS (PAKISTANI UNIVERSITIES AID & MERIT)',
  description: 'Explore financial aid at Pakistani universities and government schemes, minority education grants, official provider links and application checklists.',
  alternates: { canonical: '/scholarship/national' },
  openGraph: {
    title: 'NATIONAL SCHOLARSHIPS (PAKISTANI UNIVERSITIES AID & MERIT) | ENGINEER YASIN',
    description: 'Explore financial aid at Pakistani universities and government schemes, minority education grants, official provider links and application checklists.',
    url: 'https://www.engineeryasin.xyz/scholarship/national',
    type: 'website',
    images: [{ url: '/images/academic/classroom.webp', width: 1200, height: 630, alt: 'National University Merit Scholarships Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NATIONAL SCHOLARSHIPS (PAKISTANI UNIVERSITIES AID & MERIT) | ENGINEER YASIN',
    description: 'Explore financial aid at Pakistani universities and government schemes, minority education grants, official provider links and application checklists.',
    images: ['/images/academic/classroom.webp'],
  }
}

export default function NationalPage() {
  return <><div className="mx-auto mt-5 w-full max-w-6xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Reference directory: dates, funding and eligibility may be historical or unverified. Check the original provider before relying on them.</div><NationalScholarshipsPage /></>
}
