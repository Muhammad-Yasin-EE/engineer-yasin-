import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Progressive Group Task Guide",
  "description": "Learn progressive group task concepts and cooperative problem-solving practice.",
  "alternates": {
    "canonical": "/issb/pgt"
  },
  "openGraph": {
    "title": "ISSB Progressive Group Task Guide",
    "description": "Learn progressive group task concepts and cooperative problem-solving practice.",
    "url": "/issb/pgt"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Progressive Group Task Guide",
    "description": "Learn progressive group task concepts and cooperative problem-solving practice."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
