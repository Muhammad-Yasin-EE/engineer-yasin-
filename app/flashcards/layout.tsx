import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Armed Forces Revision Flashcards",
  "description": "Review general knowledge, ISSB concepts and interview preparation using interactive flashcards.",
  "alternates": {
    "canonical": "/flashcards"
  },
  "openGraph": {
    "title": "Armed Forces Revision Flashcards",
    "description": "Review general knowledge, ISSB concepts and interview preparation using interactive flashcards.",
    "url": "/flashcards"
  },
  "twitter": {
    "card": "summary",
    "title": "Armed Forces Revision Flashcards",
    "description": "Review general knowledge, ISSB concepts and interview preparation using interactive flashcards."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
