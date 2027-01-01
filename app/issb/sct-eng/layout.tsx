import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB English Sentence Completion Practice",
  "description": "Practice English sentence completion with independent timed exercises.",
  "alternates": {
    "canonical": "/issb/sct-eng"
  },
  "openGraph": {
    "title": "ISSB English Sentence Completion Practice",
    "description": "Practice English sentence completion with independent timed exercises.",
    "url": "/issb/sct-eng"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB English Sentence Completion Practice",
    "description": "Practice English sentence completion with independent timed exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
