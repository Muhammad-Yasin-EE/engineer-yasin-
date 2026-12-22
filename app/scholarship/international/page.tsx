import type { Metadata } from 'next'
import InternationalScholarshipsPage from '@/components/InternationalScholarshipsPage'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'INTERNATIONAL SCHOLARSHIPS (STUDY ABROAD) – OFFICIAL PROVIDER LINKS',
  description: 'Complete individual scholarship cards for Chevening UK, Fulbright USA, DAAD Germany EPOS (20 courses), Turkiye Burslari, MEXT Japan, HEC foreign nominations and women grants.',
  alternates: { canonical: '/scholarship/international' },
  openGraph: {
    title: 'INTERNATIONAL SCHOLARSHIPS (STUDY ABROAD) – OFFICIAL PROVIDER LINKS | ENGINEER YASIN',
    description: 'Complete individual scholarship cards for Chevening UK, Fulbright USA, DAAD Germany EPOS (20 courses), Turkiye Burslari, MEXT Japan, HEC foreign nominations and women grants.',
    url: 'https://www.engineeryasin.xyz/scholarship/international',
    type: 'website',
    images: [{ url: '/images/academic/library.webp', width: 1200, height: 630, alt: 'International Scholarships Directory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INTERNATIONAL SCHOLARSHIPS (STUDY ABROAD) – OFFICIAL PROVIDER LINKS | ENGINEER YASIN',
    description: 'Complete individual scholarship cards for Chevening UK, Fulbright USA, DAAD Germany EPOS, Turkiye Burslari, MEXT Japan, HEC foreign nominations and women grants.',
    images: ['/images/academic/library.webp'],
  }
}

export default function InternationalPage() {
  return <><div className="mx-auto mt-5 w-full max-w-6xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Reference directory: dates, funding and eligibility may be historical or unverified. Check the original provider before relying on them.</div><InternationalScholarshipsPage /></>
}
