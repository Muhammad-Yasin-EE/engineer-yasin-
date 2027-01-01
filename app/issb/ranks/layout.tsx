import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Pakistan Armed Forces Equivalent Officer Ranks",
  "description": "Compare Army, Navy and Air Force officer ranks for general knowledge and ISSB preparation.",
  "alternates": {
    "canonical": "/issb/ranks"
  },
  "openGraph": {
    "title": "Pakistan Armed Forces Equivalent Officer Ranks",
    "description": "Compare Army, Navy and Air Force officer ranks for general knowledge and ISSB preparation.",
    "url": "/issb/ranks"
  },
  "twitter": {
    "card": "summary",
    "title": "Pakistan Armed Forces Equivalent Officer Ranks",
    "description": "Compare Army, Navy and Air Force officer ranks for general knowledge and ISSB preparation."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
