import Link from 'next/link'
import AcademicTheme from '@/components/cms/AcademicTheme'
import {academicMetadata,studySkillsCopy,studySkillsPath} from '@/lib/cms/academicSearch'

export const metadata=academicMetadata(studySkillsPath,{...studySkillsCopy,kind:'article'})
const articleSchema={ '@context':'https://schema.org','@type':'Article',headline:studySkillsCopy.title,description:studySkillsCopy.description,inLanguage:'en',mainEntityOfPage:'https://www.engineeryasin.xyz'+studySkillsPath }
const articles=[
  {
    title:'Use active recall for everyday revision',
    intro:'Instead of only rereading notes, try recalling the important idea from memory and then comparing it with your notes. The goal is to notice gaps, not to get every question right immediately.',
    steps:[
      'Choose one short topic, such as the definition of a derivative, and read a reliable explanation.',
      'Close your notes. Write the definition in your own words and explain it with a simple example.',
      'Check your explanation against the original material. Correct misunderstandings and mark one detail to revise later.',
      'Return to the same topic on another day. Mix familiar questions with a few that still need practice, and take regular breaks.',
    ],
    example:'Try a flashcard with “What is an electric current?” on one side. Answer “the rate of flow of electric charge” before turning it over. Then explain the unit, amperes, in your own words.',
  },
  {
    title:'Solve simple linear equations step by step',
    intro:'A linear equation uses an unknown variable to express an equality. Solving it means identifying the value that makes the equation true. Use equivalent operations on both sides.',
    steps:[
      'Start with 3x + 7 = 22. Identify x as the unknown.',
      'Subtract 7 from both sides: 3x = 15.',
      'Divide both sides by 3: x = 5.',
      'Check the answer in the original equation: 3 × 5 + 7 = 22.',
    ],
    example:'Practise with 4y − 6 = 14. Add 6 to both sides to get 4y = 20, then divide by 4. The solution is y = 5. Substitute it back to verify the equality.',
  },
  {
    title:'Understand a basic circuit calculation',
    intro:'Ohm’s law relates the voltage across an ideal resistor, the current through it and its resistance: V = IR. Before calculating, write each value with its unit and decide which quantity is unknown. This is a paper-based calculation exercise.',
    steps:[
      'Suppose an ideal resistor has a resistance of 6 Ω and a current of 0.5 A.',
      'Use V = IR. Substitute the values: V = 0.5 × 6.',
      'The voltage is 3 V. Check that amperes multiplied by ohms gives volts.',
      'Now keep 3 V fixed and use a hypothetical 12 Ω resistor. The calculated current is I = 3/12 = 0.25 A.',
    ],
    example:'When revising circuit theory, explain why current is smaller in the second calculation: the voltage is unchanged but the ideal resistance is larger. Keep track of whether you are solving for voltage, current or resistance.',
  },
]
export default function Page(){return <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6"><AcademicTheme><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleSchema).replace(/</g,'\\u003c')}}/><header className="mb-6 space-y-2"><Link href="/guides" className="text-sm font-semibold underline">Back to academic learning guides</Link><h1 className="text-3xl font-black sm:text-4xl">Study skills: active recall, algebra and circuits</h1><p className="text-slate-600">Three original lessons with practical examples for general academic learning.</p></header><div className="space-y-5">{articles.map(article=><article key={article.title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{article.title}</h2><p className="mt-3 leading-relaxed text-slate-600">{article.intro}</p><ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-slate-700">{article.steps.map(step=><li key={step}>{step}</li>)}</ol><aside className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-bold text-slate-900">Worked example</h3><p className="mt-2 leading-relaxed text-slate-600">{article.example}</p></aside></article>)}</div><nav aria-label="Related academic resources" className="mt-6 flex flex-wrap gap-3 text-sm font-semibold"><Link className="rounded-lg border border-slate-300 px-4 py-3" href="/learn">Open the academic study desk</Link><Link className="rounded-lg border border-slate-300 px-4 py-3" href="/study-practice">Practise academic questions</Link><Link className="rounded-lg border border-slate-300 px-4 py-3" href="/ebooks">Explore open textbooks</Link></nav></AcademicTheme></div>}
