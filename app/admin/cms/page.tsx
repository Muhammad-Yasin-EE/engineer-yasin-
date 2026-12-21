import type {Metadata} from 'next'
import CmsEditor from '@/components/cms/CmsEditor'
export const metadata:Metadata={title:'Website editor',robots:{index:false,follow:false}}
export default function CmsPage(){return <CmsEditor/>}
