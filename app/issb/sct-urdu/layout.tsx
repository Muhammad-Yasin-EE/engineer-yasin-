import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Urdu Sentence Completion Practice",
  "description": "Practice Urdu sentence completion with independent timed exercises.",
  "alternates": {
    "canonical": "/issb/sct-urdu"
  },
  "openGraph": {
    "title": "ISSB Urdu Sentence Completion Practice",
    "description": "Practice Urdu sentence completion with independent timed exercises.",
    "url": "/issb/sct-urdu"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Urdu Sentence Completion Practice",
    "description": "Practice Urdu sentence completion with independent timed exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
