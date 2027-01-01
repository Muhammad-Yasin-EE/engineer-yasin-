import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Armed Forces Initial Test Preparation',
  description: 'Practice verbal, non-verbal and academic reasoning for Pakistan Army, Navy and Air Force entrance tests. Independent timed mock tests and preparation.',
  openGraph: {
    title: 'Armed Forces Initial Test Preparation',
    description: 'Practice verbal, non-verbal and academic reasoning for Pakistan Army, Navy and Air Force entrance tests. Independent timed mock tests and preparation.',
    type: 'website',
  }
}

export default function PrepLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
