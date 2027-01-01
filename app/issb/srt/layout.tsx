import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Situation Reaction Test Practice",
  "description": "Practice independent situational judgement and reasoned responses.",
  "alternates": {
    "canonical": "/issb/srt"
  },
  "openGraph": {
    "title": "ISSB Situation Reaction Test Practice",
    "description": "Practice independent situational judgement and reasoned responses.",
    "url": "/issb/srt"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Situation Reaction Test Practice",
    "description": "Practice independent situational judgement and reasoned responses."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
