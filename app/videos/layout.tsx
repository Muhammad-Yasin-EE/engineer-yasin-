import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Preparation Video Tutorials",
  "description": "Find updates on planned independent preparation video tutorials.",
  "alternates": {
    "canonical": "/videos"
  },
  "openGraph": {
    "title": "Preparation Video Tutorials",
    "description": "Find updates on planned independent preparation video tutorials.",
    "url": "/videos"
  },
  "twitter": {
    "card": "summary",
    "title": "Preparation Video Tutorials",
    "description": "Find updates on planned independent preparation video tutorials."
  },
  "robots": {
    "index": false,
    "follow": false
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
