'use client'

import Link from 'next/link'
import BrandMark from './BrandMark'
import { useSiteCms } from './cms/SiteCmsProvider'
import { brand } from '@/lib/data/brand'

export default function Footer() {
  const cms = useSiteCms()
  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0A192F] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-black text-white">
              <BrandMark logo={cms?.logo} className="h-11 w-11" />
              <span className="flex min-w-0 flex-col">
                <span className="font-black uppercase tracking-tight leading-tight">{cms?.brandName || brand.name}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">Armed Forces Prep</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {cms?.footerText || brand.footer}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-bold text-[#D4AF37]">
              Pakistan Army · Navy · Air Force · ISSB
            </p>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-white">Armed Forces</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/army" className="hover:text-[#D4AF37] transition-colors">Pakistan Army</Link></li>
              <li><Link href="/navy" className="hover:text-[#D4AF37] transition-colors">Pakistan Navy</Link></li>
              <li><Link href="/paf" className="hover:text-[#D4AF37] transition-colors">Pakistan Air Force</Link></li>
              <li><Link href="/issb" className="hover:text-[#D4AF37] transition-colors">ISSB Master Suite</Link></li>
              <li><Link href="/quizzes" className="hover:text-[#D4AF37] transition-colors">Mock Tests Vault</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-white">Candidate Tools</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/prep" className="hover:text-[#D4AF37] transition-colors">Initial Test Hub</Link></li>
              <li><Link href="/flashcards" className="hover:text-[#D4AF37] transition-colors">ISSB Flashcards</Link></li>
              <li><Link href="/study-planner" className="hover:text-[#D4AF37] transition-colors">Study Planner</Link></li>
              <li><Link href="/ranks/army" className="hover:text-[#D4AF37] transition-colors">Ranks &amp; Insignia</Link></li>
              <li><Link href="/centers/army" className="hover:text-[#D4AF37] transition-colors">Selection Centers</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-white">Platform</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-[#D4AF37] transition-colors">Pricing &amp; Passes</Link></li>
              <li><Link href="/leaderboard" className="hover:text-[#D4AF37] transition-colors">Leaderboard</Link></li>
              <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">About &amp; Standards</Link></li>
              <li><Link href="/p/privacy" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/p/terms" className="hover:text-[#D4AF37] transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {cms?.brandName || brand.name}. All rights reserved.</p>
          <p>Independent preparation platform — not officially affiliated with Pak Army, Navy, PAF, or ISSB.</p>
        </div>
      </div>
    </footer>
  )
}
