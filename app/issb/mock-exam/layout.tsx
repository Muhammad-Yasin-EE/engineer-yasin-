import type { Metadata } from 'next'
export const metadata: Metadata = {title:"ISSB Mock Practice",description:"Explore independent ISSB-style practice tasks and review exercises.",alternates:{canonical:'/issb/mock-exam'},openGraph:{title:"ISSB Mock Practice",description:"Explore independent ISSB-style practice tasks and review exercises.",url:'/issb/mock-exam'}}
export default function Layout({children}:{children:React.ReactNode}) { return <>{children}</> }
