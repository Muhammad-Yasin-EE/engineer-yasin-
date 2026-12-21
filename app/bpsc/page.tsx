import ExamPage from '@/app/prep/[category]/[exam]/page'

import { ExternalLink } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 3600

export async function generateMetadata() {
  const title = 'Balochistan Public Service Commission (BPSC) Resources'
  const description = 'Find BPSC official job announcements and syllabi, plus available on-site practice resources.'
  const url = 'https://www.engineeryasin.xyz/bpsc'
  const image = '/images/card-bpsc.jpg'

  return {
    title,
    description,
    alternates: { canonical: '/bpsc' },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: 'BPSC Quetta Live Recruitment & Prep Portal' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    }
  }
}

export default function DirectBpscPage() {
  return (
    <>
      <section aria-labelledby="bpsc-official" className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 id="bpsc-official" className="text-xl font-bold text-[#0A192F]">Official BPSC information</h2>
          <p className="mt-2 text-sm text-slate-600">The commission publishes current advertisements and syllabi on its own website. These links open the official source; on-site practice resources are listed below when available.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="https://bpsc.gob.pk/BPSC/pages?jobs=" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-4 py-3 text-sm font-bold text-white">Official announcements <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
            <a href="https://bpsc.gob.pk/BPSC/pages?Syllabi=" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A192F]">Official syllabi <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
            <Link href="/study-practice" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0A192F]">Free general academic practice</Link>
          </div>
        </div>
      </section>
      <ExamPage params={Promise.resolve({ category: 'public-service', exam: 'bpsc' })} />
    </>
  )
}
