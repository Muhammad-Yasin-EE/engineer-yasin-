import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Practice Quiz Leaderboard",
  "description": "View independent practice quiz rankings, not official selection results.",
  "alternates": {
    "canonical": "/leaderboard"
  },
  "openGraph": {
    "title": "Practice Quiz Leaderboard",
    "description": "View independent practice quiz rankings, not official selection results.",
    "url": "/leaderboard"
  },
  "twitter": {
    "card": "summary",
    "title": "Practice Quiz Leaderboard",
    "description": "View independent practice quiz rankings, not official selection results."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
