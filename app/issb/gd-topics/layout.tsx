import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Group Discussion Topics",
  "description": "Practice group discussion skills with independent discussion topics and preparation guidance.",
  "alternates": {
    "canonical": "/issb/gd-topics"
  },
  "openGraph": {
    "title": "ISSB Group Discussion Topics",
    "description": "Practice group discussion skills with independent discussion topics and preparation guidance.",
    "url": "/issb/gd-topics"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Group Discussion Topics",
    "description": "Practice group discussion skills with independent discussion topics and preparation guidance."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
