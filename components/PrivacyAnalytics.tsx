'use client'
import {usePathname} from 'next/navigation'
import {Analytics} from '@vercel/analytics/next'
import LearningAnalytics from './cms/LearningAnalytics'
import {isAuthPage} from '@/lib/data/authFlow'

function sensitivePath(path: string | null) {
  if (!path) return true
  return isAuthPage(path.replace(/\/$/,'')) ||
    /^\/(?:account|dashboard|admin|auth|cart|checkout|track)(?:\/|$)/.test(path)
}

export default function PrivacyAnalytics() {
  const pathname = usePathname()
  if (sensitivePath(pathname)) return null
  return <><Analytics beforeSend={event => {
    try {
      const privacy = navigator as Navigator & {globalPrivacyControl?: boolean}
      if (privacy.doNotTrack === '1' || privacy.globalPrivacyControl === true) return null
      const url = new URL(event.url, window.location.origin)
      if (sensitivePath(url.pathname)) return null
      url.search = ''
      url.hash = ''
      return {...event, url: url.toString()}
    } catch { return null }
  }}/><LearningAnalytics/></>
}
