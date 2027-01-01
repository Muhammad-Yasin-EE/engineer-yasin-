import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Command Task Practice",
  "description": "Understand command task practice, teamwork and independent planning exercises.",
  "alternates": {
    "canonical": "/issb/ct"
  },
  "openGraph": {
    "title": "ISSB Command Task Practice",
    "description": "Understand command task practice, teamwork and independent planning exercises.",
    "url": "/issb/ct"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Command Task Practice",
    "description": "Understand command task practice, teamwork and independent planning exercises."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
