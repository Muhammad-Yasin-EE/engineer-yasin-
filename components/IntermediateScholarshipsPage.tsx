'use client'
import {scholarshipImage} from '@/lib/data/academicSources'
import LearningFeedback from '@/components/cms/LearningFeedback'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Award, ExternalLink, MessageCircle, BookOpen } from 'lucide-react'

export default function IntermediateScholarshipsPage() {
  const [customItems, setCustomItems] = useState<any[]>([])
  const [deletedIds, setDeletedIds] = useState<string[]>([])
  const [updatesUnavailable, setUpdatesUnavailable] = useState(false)

  useEffect(() => {
    fetch('/api/admin/portal-manager')
      .then(res => {
        if (!res.ok) throw new Error('Scholarship updates unavailable')
        return res.json()
      })
      .then(data => {
        if (data) {
          setCustomItems((data.customItems || []).filter((i: any) => i.type === 'scholarship' && i.category === 'intermediate'))
          setDeletedIds(data.deletedIds || [])
        }
      })
      .catch(() => setUpdatesUnavailable(true))
  }, [])

  const previewScholarships = [
    { id: 'inter-peef-outreach', name: 'Punjab Educational Endowment Fund (PEEF)', board: 'PEEF', desc: 'Explore outreach and special quota scholarship information. Availability and selection rules depend on the current scheme and education level.', deadline: 'Check current scheme', applyUrl: 'https://student.peef.org.pk/', image: '/images/inter-peef-talent.jpg' },
    { id: 'inter-bisp-taleemi', name: 'Benazir Taleemi Wazaif', board: 'Benazir Income Support Programme', desc: 'Education support for eligible children from active Kafalat beneficiary families, including secondary and higher-secondary study.', deadline: 'Check official program', applyUrl: 'https://www.bisp.gov.pk/Detail/YzNlY2Q2ZGYtNjIwZS00MjNiLWFhMmEtZGM5NWNkMjZhMjQ3', image: '/images/scholarship-portal-intermediate.jpg' },
    { id: 'inter-pbm-education', name: 'Pakistan Bait-ul-Mal Education Assistance', board: 'Pakistan Bait-ul-Mal', desc: 'The education assistance program supports eligible students at public-sector educational and technical institutions.', deadline: 'Check provider requirements', applyUrl: 'https://www.pbm.gov.pk/Project-IFA.html', image: '/images/scholarship-portal-intermediate.jpg' },
  ]
  const scholarships = [
    ...customItems.map(c => ({
      id: c.id,
      name: c.title,
      board: c.organization || 'Pre-University Board & Commission',
      desc: c.description || 'See the provider for current eligibility and funding details.',
      deadline: c.closingDate || 'See official portal',
      applyUrl: c.applyUrl,
      image: c.imageUrl || '/images/scholarship-portal-intermediate.jpg'
    })),
    ...previewScholarships.filter(item => !deletedIds.includes(item.id))
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow flex flex-col gap-10 bg-white text-gray-800">
      <Link href="/scholarships" className="inline-flex items-center gap-2 text-xs font-extrabold text-gray-500 hover:text-[#B8212E] w-fit transition-colors uppercase tracking-wider">
        <ArrowLeft className="w-4 h-4" /> Back to Scholarship Categories
      </Link>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-slate-700" role="status">
        Application windows and eligibility can change. Confirm the current details on the official provider’s website before applying.
        {updatesUnavailable && <p className="mt-1 font-semibold">The latest portal updates are temporarily unavailable; the directory below may be incomplete.</p>}
      </div>

      {/* ── HERO BANNER WITH IMAGE ─────────────────────────────────────── */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-gray-200 min-h-[280px] sm:min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0 bg-[#0A192F]/90 z-10 mix-blend-multiply" />
        <Image 
          src="/images/academic/classroom.webp" 
          alt="12th/FSc & Colleges Scholarships Portal Pakistan" 
          fill 
          priority 
          className="absolute inset-0 object-cover object-center" 
        />
        <div className="relative z-20 flex flex-col items-center text-center px-4 py-8 sm:p-14 text-white w-full min-w-0 max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-black uppercase tracking-widest mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5" /> 🎓 MATRIC, FSC, ICS &amp; CADET COLLEGES MERIT SCHEMES
          </span>
          <h1 className="text-2xl sm:text-5xl md:text-6xl font-black break-words max-w-full tracking-tight mb-4 drop-shadow-lg text-white uppercase leading-none">
            12TH/FSC & COLLEGES SCHOLARSHIPS
          </h1>
          <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium text-gray-200 drop-shadow-md leading-relaxed">
            Discover premier national scholarships, tuition fee waivers, and monthly stipends for Matric, FA, FSc, and pre-university honors students across Pakistan.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <a
              href="https://chat.whatsapp.com/IzPd4vwXbrjGhAkanhYvTp?s=cl&p=a&ilr=0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#0A192F] font-black text-xs sm:text-sm uppercase rounded-xl shadow-lg inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 fill-current" /> Join WhatsApp Scholarship Alerts &rarr;
            </a>
            <Link
              href="/quizzes"
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-[#0A192F] font-black text-xs sm:text-sm uppercase rounded-xl shadow-lg inline-flex items-center gap-2"
            >
              <BookOpen className="w-5 h-5" /> Attempt Cadet &amp; College Entry Mock Quizzes
            </Link>
          </div>
        </div>
      </div>

      {/* ── SCHOLARSHIP CARDS GRID ────────────────────────────────────── */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-gray-200 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase text-[#0A192F] tracking-tight">
              INTERMEDIATE &amp; FSC SCHOLARSHIP DIRECTORY
            </h2>
            <p className="text-xs font-extrabold text-gray-500 uppercase tracking-widest">
              Updated National Pre-University Academic Grants &amp; Tuition Aid
            </p>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-[#0A192F] font-black text-xs rounded-xl border border-slate-300 self-start sm:self-auto">
            {scholarships.length} Listed Programs
          </span>
        </div>

        {scholarships.length === 0 && <p className="rounded-xl border border-slate-200 p-6 text-center text-slate-600" role="status">No programs are currently listed. Please check back later.</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scholarships.map((item) => (
            <div
              key={item.id}
              className="bg-white text-gray-800 rounded-3xl shadow-xl border-2 border-gray-200 hover:border-[#B8212E] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 group"
            >
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden border-b border-gray-200">
                <Image unoptimized src={scholarshipImage(item.image,'intermediate')} alt="Illustrative classroom" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-3 left-3 z-10">
                  <span className="text-xs font-black uppercase tracking-widest text-white bg-emerald-600 px-3 py-1 rounded-full shadow">
                    Pre-University Grant
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex flex-col flex-grow justify-between">
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-[#0A192F] uppercase tracking-tight leading-snug group-hover:text-[#B8212E] transition-colors">
                    {item.name}
                  </h3>
                  
                  <div className="text-xs text-slate-700 font-bold bg-slate-50 p-2.5 rounded-xl border border-gray-200">
                    🏫 <strong>Board / Authority:</strong> {item.board}
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>

                  <div className="text-[11px] text-slate-700 bg-amber-50 p-2.5 rounded-xl border-l-4 border-emerald-500 font-bold">
                    📅 Application Window: {item.deadline}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-200 flex flex-col gap-3">
                  <a
                    href={item.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all text-center group-hover:bg-[#B8212E]"
                  >
                    OFFICIAL PROGRAM INFORMATION <ExternalLink className="w-4 h-4 text-amber-400" />
                  </a>
                  <Link
                    href="/quizzes"
                    className="text-center text-[11px] font-black text-slate-600 hover:text-[#B8212E] transition-colors"
                  >
                    Attempt Entry Test MCQs &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MONETIZED AD CALLOUT BANNER ───────────────────────────────── */}
      <div className="bg-[#0A192F] text-white rounded-3xl p-8 sm:p-10 text-center flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-slate-800 mt-4">
        <div className="space-y-2 max-w-2xl text-left">
          <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full">
            🚀 MAXIMIZE YOUR FSC &amp; COLLEGE SCHOLARSHIP AWARDS
          </span>
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-2">
            JOIN VIP WHATSAPP ALERT COMMUNITY
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed">
            Receive verified notification alerts the day PEEF, Workers Welfare Board, and Government scholarship portals open for FSc and Intermediate students!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full md:w-auto">
          <a
            href="https://chat.whatsapp.com/IzPd4vwXbrjGhAkanhYvTp?s=cl&p=a&ilr=0"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#25D366] hover:bg-[#1EBE5B] text-[#0A192F] font-black rounded-2xl shadow-xl transition-transform hover:scale-105 flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
          >
            <MessageCircle className="w-5 h-5 fill-current" /> JOIN WHATSAPP ALERT GROUP &rarr;
          </a>
        </div>
      </div>
    <p className="text-xs text-slate-500 text-center">Academic photos are illustrative unless an administrator has supplied an institution-specific image.</p><LearningFeedback section="scholarships"/></div>
  )
}
