import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Group Obstacle Race Guide",
  "description": "Review teamwork and preparation guidance for ISSB group obstacle exercises.",
  "alternates": {
    "canonical": "/issb/snake-race"
  },
  "openGraph": {
    "title": "ISSB Group Obstacle Race Guide",
    "description": "Review teamwork and preparation guidance for ISSB group obstacle exercises.",
    "url": "/issb/snake-race"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Group Obstacle Race Guide",
    "description": "Review teamwork and preparation guidance for ISSB group obstacle exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
