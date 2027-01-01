import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Pointer Story Writing Practice",
  "description": "Practice writing coherent, original stories using prompts and reflection.",
  "alternates": {
    "canonical": "/issb/pointer-story"
  },
  "openGraph": {
    "title": "ISSB Pointer Story Writing Practice",
    "description": "Practice writing coherent, original stories using prompts and reflection.",
    "url": "/issb/pointer-story"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Pointer Story Writing Practice",
    "description": "Practice writing coherent, original stories using prompts and reflection."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
