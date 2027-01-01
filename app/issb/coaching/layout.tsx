import type { Metadata } from 'next'
export const metadata: Metadata = {title:"ISSB Coaching & Preparation",description:"Explore available coaching and independent ISSB preparation resources.",alternates:{canonical:'/issb/coaching'},openGraph:{title:"ISSB Coaching & Preparation",description:"Explore available coaching and independent ISSB preparation resources.",url:'/issb/coaching'}}
export default function Layout({children}:{children:React.ReactNode}) { return <>{children}</> }
