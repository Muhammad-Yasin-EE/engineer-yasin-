import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Personal Dashboard",
  "description": "View your personal ISSB practice results.",
  "alternates": {
    "canonical": "/issb/dashboard"
  },
  "openGraph": {
    "title": "ISSB Personal Dashboard",
    "description": "View your personal ISSB practice results.",
    "url": "/issb/dashboard"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Personal Dashboard",
    "description": "View your personal ISSB practice results."
  },
  "robots": {
    "index": false,
    "follow": false
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
