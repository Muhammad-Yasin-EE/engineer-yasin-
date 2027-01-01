import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Thematic Apperception Test Practice",
  "description": "Practice original picture-story exercises and structured self-reflection.",
  "alternates": {
    "canonical": "/issb/tat"
  },
  "openGraph": {
    "title": "ISSB Thematic Apperception Test Practice",
    "description": "Practice original picture-story exercises and structured self-reflection.",
    "url": "/issb/tat"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Thematic Apperception Test Practice",
    "description": "Practice original picture-story exercises and structured self-reflection."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
