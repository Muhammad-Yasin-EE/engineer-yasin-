import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Deputy President Interview Practice",
  "description": "Prepare for an independent ISSB-style interview with reflection and interview guidance.",
  "alternates": {
    "canonical": "/issb/dp-interview"
  },
  "openGraph": {
    "title": "ISSB Deputy President Interview Practice",
    "description": "Prepare for an independent ISSB-style interview with reflection and interview guidance.",
    "url": "/issb/dp-interview"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Deputy President Interview Practice",
    "description": "Prepare for an independent ISSB-style interview with reflection and interview guidance."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
