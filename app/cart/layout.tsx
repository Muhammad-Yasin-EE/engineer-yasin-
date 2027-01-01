import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Your Cart",
  "description": "Review selected items.",
  "alternates": {
    "canonical": "/cart"
  },
  "openGraph": {
    "title": "Your Cart",
    "description": "Review selected items.",
    "url": "/cart"
  },
  "twitter": {
    "card": "summary",
    "title": "Your Cart",
    "description": "Review selected items."
  },
  "robots": {
    "index": false,
    "follow": false
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
