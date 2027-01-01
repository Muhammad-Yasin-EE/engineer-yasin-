import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "ISSB GTO Practice Evaluator",
  "description": "Access independent group testing preparation and practice evaluation tools.",
  "alternates": {
    "canonical": "/issb/gto-evaluator"
  },
  "openGraph": {
    "title": "ISSB GTO Practice Evaluator",
    "description": "Access independent group testing preparation and practice evaluation tools.",
    "url": "/issb/gto-evaluator"
  },
  "twitter": {
    "card": "summary",
    "title": "ISSB GTO Practice Evaluator",
    "description": "Access independent group testing preparation and practice evaluation tools."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
