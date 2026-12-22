import type { Metadata } from 'next'
import IntermediateScholarshipsPage from '@/components/IntermediateScholarshipsPage'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'INTERMEDIATE & FSC SCHOLARSHIPS (MATRIC & COLLEGES)',
  description: 'Verified educational scholarships, tuition waivers, and monthly stipends for Matric, FA, FSc, Intermediate students, Cadet Colleges and pre-university programs across Pakistan.',
  alternates: { canonical: '/scholarship/intermediate' },
  openGraph: {
    title: 'INTERMEDIATE & FSC SCHOLARSHIPS (MATRIC & COLLEGES) | ENGINEER YASIN',
    description: 'Verified educational scholarships, tuition waivers, and monthly stipends for Matric, FA, FSc, Intermediate students, Cadet Colleges and pre-university programs across Pakistan.',
    url: 'https://www.engineeryasin.xyz/scholarship/intermediate',
    type: 'website',
    images: [{ url: '/images/academic/classroom.webp', width: 1200, height: 630, alt: 'Intermediate & FSc Scholarships Portal Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INTERMEDIATE & FSC SCHOLARSHIPS (MATRIC & COLLEGES) | ENGINEER YASIN',
    description: 'Verified educational scholarships, tuition waivers, and monthly stipends for Matric, FA, FSc, Intermediate students, Cadet Colleges and pre-university programs across Pakistan.',
    images: ['/images/academic/classroom.webp'],
  }
}

export default function IntermediatePage() {
  return <><div className="mx-auto mt-5 w-full max-w-6xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Reference directory: dates, funding and eligibility may be historical or unverified. Check the original provider before relying on them.</div><IntermediateScholarshipsPage /></>
}
