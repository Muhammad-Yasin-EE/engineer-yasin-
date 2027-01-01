import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Psychology Interview Simulator",
  "description": "Practice independent psychology-style interview questions in a virtual simulator.",
  "alternates": {
    "canonical": "/issb/ai-interview"
  },
  "openGraph": {
    "title": "ISSB Psychology Interview Simulator",
    "description": "Practice independent psychology-style interview questions in a virtual simulator.",
    "url": "/issb/ai-interview"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Psychology Interview Simulator",
    "description": "Practice independent psychology-style interview questions in a virtual simulator."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
