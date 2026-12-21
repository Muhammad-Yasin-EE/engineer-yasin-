import type { Metadata } from 'next'
import Link from 'next/link'
import GeneralStudyPractice from '@/components/GeneralStudyPractice'
import { studyQuestions, studySubjects } from '@/lib/data/generalStudyPractice'

export const metadata: Metadata = {
  title: 'Free Academic Study Practice',
  description: 'Practice original English, mathematics, science and logical reasoning questions with explanations and instant feedback.',
  alternates: { canonical: '/study-practice' },
}

export default function StudyPracticePage() {
  const count = studySubjects.reduce((sum, subject) => sum + studyQuestions[subject].length, 0)
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-3">
        <Link href="/" className="text-sm font-semibold text-[#B8212E] hover:underline">Home</Link>
        <h1 className="text-3xl font-black tracking-tight text-[#0A192F] sm:text-4xl">Free academic study practice</h1>
        <p className="text-base leading-relaxed text-slate-600">Build your understanding with {count} original questions across {studySubjects.length} subjects. Choose a subject, answer each question and learn from the explanations. No account required.</p>
        <p className="text-sm text-slate-500">Independent general learning material, not official examination past papers.</p>
      </header>
      <GeneralStudyPractice />
    </div>
  )
}
