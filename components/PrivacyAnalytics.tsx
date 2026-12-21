'use client'
import {usePathname} from 'next/navigation'
import {Analytics} from '@vercel/analytics/next'
import LearningAnalytics from './cms/LearningAnalytics'
import {isAuthPage} from '@/lib/data/authFlow'
export default function PrivacyAnalytics(){const pathname=usePathname();return isAuthPage(pathname)||pathname.startsWith('/admin')?null:<><Analytics/><LearningAnalytics/></>}
