'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Shield } from 'lucide-react'
import { useSiteCms } from './cms/SiteCmsProvider'
import { isAuthPage } from '@/lib/data/authFlow'
import dynamic from 'next/dynamic'

const Navbar = dynamic(() => import('./Navbar'), {
  loading: () => <div className="h-16 border-b border-slate-200 bg-white" />,
})
const Footer = dynamic(() => import('./Footer'))

export function AppHeader() {
  const pathname = usePathname()
  const cms = useSiteCms()
  const isFullscreen = pathname === '/issb/ai-interview' || pathname === '/flashcards'
  if (isFullscreen) return null

  if (isAuthPage(pathname)) {
    return (
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2 font-black text-[#0A192F]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A192F] text-[#D4AF37]">
              <Shield className="h-5 w-5" />
            </span>
            <span className="truncate">{cms?.brandName || 'Engineer Yasin'}</span>
          </Link>
          <Link
            href="/"
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-bold text-[#B8212E] hover:bg-rose-50"
          >
            Home
          </Link>
        </div>
      </header>
    )
  }

  return (
    <>
      <Navbar />
      {cms?.showAnnouncement && cms.announcement && !pathname.startsWith('/admin') && (
        <div
          className="break-words px-4 py-2 text-center text-sm font-semibold text-white"
          style={{ backgroundColor: cms.accent || '#B8212E' }}
        >
          {cms.announcementLink ? (
            <a href={cms.announcementLink} className="underline">
              {cms.announcement}
            </a>
          ) : (
            cms.announcement
          )}
        </div>
      )}
    </>
  )
}

export function AppFooter() {
  const pathname = usePathname()
  const isFullscreen = pathname === '/issb/ai-interview' || pathname === '/flashcards'
  if (isFullscreen) return null
  if (isAuthPage(pathname)) {
    return (
      <footer className="border-t border-slate-200 bg-white px-4 py-5 text-center text-xs text-slate-600">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3">
          <Link href="/p/privacy" className="hover:text-[#0A192F]">Privacy Policy</Link>
          <Link href="/p/terms" className="hover:text-[#0A192F]">Terms</Link>
          <Link href="/" className="hover:text-[#0A192F]">Home</Link>
        </div>
      </footer>
    )
  }
  return <Footer />
}
