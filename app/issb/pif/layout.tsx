import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Personal Information Form Practice",
  "description": "Prepare your practice personal information form for interview self-reflection.",
  "alternates": {
    "canonical": "/issb/pif"
  },
  "openGraph": {
    "title": "ISSB Personal Information Form Practice",
    "description": "Prepare your practice personal information form for interview self-reflection.",
    "url": "/issb/pif"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Personal Information Form Practice",
    "description": "Prepare your practice personal information form for interview self-reflection."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
