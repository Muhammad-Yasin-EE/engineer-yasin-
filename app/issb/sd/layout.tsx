import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Self Description Practice",
  "description": "Practice self-description and honest personal reflection for ISSB preparation.",
  "alternates": {
    "canonical": "/issb/sd"
  },
  "openGraph": {
    "title": "ISSB Self Description Practice",
    "description": "Practice self-description and honest personal reflection for ISSB preparation.",
    "url": "/issb/sd"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Self Description Practice",
    "description": "Practice self-description and honest personal reflection for ISSB preparation."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
