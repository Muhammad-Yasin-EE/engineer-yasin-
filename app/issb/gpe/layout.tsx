import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Group Planning Exercise",
  "description": "Learn structured group planning and problem-solving with independent practice scenarios.",
  "alternates": {
    "canonical": "/issb/gpe"
  },
  "openGraph": {
    "title": "ISSB Group Planning Exercise",
    "description": "Learn structured group planning and problem-solving with independent practice scenarios.",
    "url": "/issb/gpe"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Group Planning Exercise",
    "description": "Learn structured group planning and problem-solving with independent practice scenarios."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
