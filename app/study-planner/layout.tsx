import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "Armed Forces Study Planner",
  "description": "Create a study schedule for Army, Navy and Air Force selection preparation.",
  "alternates": {
    "canonical": "/study-planner"
  },
  "openGraph": {
    "title": "Armed Forces Study Planner",
    "description": "Create a study schedule for Army, Navy and Air Force selection preparation.",
    "url": "/study-planner"
  },
  "twitter": {
    "card": "summary",
    "title": "Armed Forces Study Planner",
    "description": "Create a study schedule for Army, Navy and Air Force selection preparation."
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
