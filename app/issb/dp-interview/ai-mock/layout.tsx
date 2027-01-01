import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Mock Interview Simulator",
  "description": "Practice interview questions using your personal information form.",
  "alternates": {
    "canonical": "/issb/dp-interview/ai-mock"
  },
  "openGraph": {
    "title": "ISSB Mock Interview Simulator",
    "description": "Practice interview questions using your personal information form.",
    "url": "/issb/dp-interview/ai-mock"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Mock Interview Simulator",
    "description": "Practice interview questions using your personal information form."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
