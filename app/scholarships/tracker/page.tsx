import {academicMetadata,academicTrackerCopy} from '@/lib/cms/academicSearch'
import Link from 'next/link'
import AcademicTheme from '@/components/cms/AcademicTheme'
import ScholarshipTracker from '@/components/cms/ScholarshipTracker'
import LearningFeedback from '@/components/cms/LearningFeedback'
export const metadata=academicMetadata('/scholarships/tracker',academicTrackerCopy)
export default function Page(){return <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6"><AcademicTheme><header className="mb-6 space-y-2"><Link href="/scholarships" className="text-sm font-semibold underline">Back to scholarship categories</Link><h1 className="text-3xl font-black sm:text-4xl">Scholarship tracker</h1><p className="text-sm text-slate-600">Verified provider links and personal deadlines. Dates and status are not automatically updated.</p></header><ScholarshipTracker/><Link href="/learn/scholarship-application-checklist" className="my-4 inline-flex text-sm font-semibold underline">Read the scholarship application checklist</Link><LearningFeedback section="scholarships"/></AcademicTheme></div>}
