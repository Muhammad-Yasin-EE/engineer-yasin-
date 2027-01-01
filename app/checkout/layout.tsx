import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Checkout",
  "description": "Review checkout details.",
  "alternates": {
    "canonical": "/checkout"
  },
  "openGraph": {
    "title": "Checkout",
    "description": "Review checkout details.",
    "url": "/checkout"
  },
  "twitter": {
    "card": "summary",
    "title": "Checkout",
    "description": "Review checkout details."
  },
  "robots": {
    "index": false,
    "follow": false
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
