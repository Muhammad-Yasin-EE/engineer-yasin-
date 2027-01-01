import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Final Group Task Guide",
  "description": "Explore final group task preparation, teamwork and problem-solving exercises.",
  "alternates": {
    "canonical": "/issb/fgt"
  },
  "openGraph": {
    "title": "ISSB Final Group Task Guide",
    "description": "Explore final group task preparation, teamwork and problem-solving exercises.",
    "url": "/issb/fgt"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Final Group Task Guide",
    "description": "Explore final group task preparation, teamwork and problem-solving exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
