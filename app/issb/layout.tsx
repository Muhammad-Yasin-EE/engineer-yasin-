import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ISSB Preparation — Practice & Study Guides',
  description:
    'Independent ISSB preparation online. Get premium practice tests for Pakistan Armed Forces (PMA, PAF, Navy). Master Psychologist Tests (TAT, WAT, SCT), GTO Tasks, and Deputy President Interviews.',
  keywords: [
    'ISSB', 'ISSB prep', 'ISSB Pakistan', 'ISSB preparation', 'GTO tasks', 'ISSB psychology tests',
    'Deputy President interview', 'PMA Long Course ISSB', 'WAT SCT TAT practice online',
    'Group testing officer', 'ISSB preparation guide', 'Pakistan Army ISSB tips', 'Engineer Yasin ISSB'
  ],
  openGraph: {
    title: 'ISSB Prep Online | Free & Premium Practice Tests',
    description: 'Best ISSB preparation online. Master Psychologist Tests, GTO Tasks, and Deputy President Interviews.',
    type: 'website',
  }
}

export default function ISSBLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
