import type {Metadata} from 'next'
import AcademicGuideEditor from '@/components/cms/AcademicGuideEditor'
export const metadata:Metadata={title:'Academic guide editor',robots:{index:false,follow:false}}
export default function Page(){return <AcademicGuideEditor/>}
