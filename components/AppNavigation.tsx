'use client'

import { usePathname } from 'next/navigation'
import Navbar from './Navbar'
import Footer from './Footer'
import SocialFloatingBar from './SocialFloatingBar'
import WhatsappPopup from './WhatsappPopup'
import {useSiteCms} from './cms/SiteCmsProvider'

export function AppHeader() {
  const pathname = usePathname()
  const cms=useSiteCms()
  const isFullscreen = pathname === '/issb/ai-interview' || pathname === '/flashcards'

  if (isFullscreen) return null

  return <><Navbar />{cms?.showAnnouncement && cms.announcement && !pathname.startsWith('/admin') && <div className="px-4 py-2 text-center text-sm font-semibold text-white" style={{backgroundColor:cms.accent}}>{cms.announcementLink ? <a href={cms.announcementLink} className="underline">{cms.announcement}</a> : cms.announcement}</div>}</>
}

export function AppFooter() {
  const pathname = usePathname()
  const isFullscreen = pathname === '/issb/ai-interview' || pathname === '/flashcards'

  if (isFullscreen) return null

  return (
    <>
      <Footer />
      {/* Restored Left-Side Social Media Bar and Bottom-Right WhatsApp Popup */}
      <SocialFloatingBar />
      <WhatsappPopup />
    </>
  )
}
