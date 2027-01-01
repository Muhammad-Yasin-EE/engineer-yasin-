import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Individual Obstacles Guide",
  "description": "Review independent preparation guidance for individual obstacle exercises.",
  "alternates": {
    "canonical": "/issb/obstacles"
  },
  "openGraph": {
    "title": "ISSB Individual Obstacles Guide",
    "description": "Review independent preparation guidance for individual obstacle exercises.",
    "url": "/issb/obstacles"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Individual Obstacles Guide",
    "description": "Review independent preparation guidance for individual obstacle exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
