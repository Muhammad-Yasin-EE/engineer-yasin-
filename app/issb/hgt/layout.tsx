import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB Half Group Task Guide",
  "description": "Explore half group task preparation and collaborative problem-solving guidance.",
  "alternates": {
    "canonical": "/issb/hgt"
  },
  "openGraph": {
    "title": "ISSB Half Group Task Guide",
    "description": "Explore half group task preparation and collaborative problem-solving guidance.",
    "url": "/issb/hgt"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB Half Group Task Guide",
    "description": "Explore half group task preparation and collaborative problem-solving guidance."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
