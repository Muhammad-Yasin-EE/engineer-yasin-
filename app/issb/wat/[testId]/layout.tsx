import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'ISSB Word Association Timed Exercise', robots: { index: false, follow: true } }
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</> }
