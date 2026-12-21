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
    images: [{ url: '/images/card-tcc.jpg', width: 1200, height: 630, alt: 'National University Merit Scholarships Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NATIONAL SCHOLARSHIPS (PAKISTANI UNIVERSITIES AID & MERIT) | ENGINEER YASIN',
    description: 'Explore financial aid at Pakistani universities and government schemes, minority education grants, official provider links and application checklists.',
    images: ['/images/card-tcc.jpg'],
  }
}

export default function NationalPage() {
  return <NationalScholarshipsPage />
}
