import type { Metadata } from 'next'
export const metadata: Metadata = {title:"ISSB Psychology Practice",description:"Independent practice for word association, sentence completion, story writing and self-reflection.",alternates:{canonical:'/issb/psychologist'},openGraph:{title:"ISSB Psychology Practice",description:"Independent practice for word association, sentence completion, story writing and self-reflection.",url:'/issb/psychologist'}}
export default function Layout({children}:{children:React.ReactNode}) { return <>{children}</> }
