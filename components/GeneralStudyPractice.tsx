'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, ArrowRight, RotateCcw } from 'lucide-react'
import { studyQuestions, studySubjects, type StudySubject } from '@/lib/data/generalStudyPractice'

import {useSiteCms} from './cms/SiteCmsProvider'

export default function GeneralStudyPractice() {
  const cms=useSiteCms()
  const bank=cms?.questions??studyQuestions
  const [subject, setSubject] = useState<StudySubject>('English')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const questions = bank[subject]
  const complete = index >= questions.length
  const selected = answers[index]
  const score = answers.reduce((total, answer, i) => total + Number(answer === questions[i]?.answer), 0)

  useEffect(()=>{setIndex(0);setAnswers([])},[bank])

  function reset(nextSubject = subject) {
    setSubject(nextSubject)
    setIndex(0)
    setAnswers([])
  }
  function choose(answer: number) {
    if (selected !== undefined) return
    setAnswers(previous => previous.length === index ? [...previous, answer] : previous)
  }
  return (
    <section className="space-y-6">
      <div aria-label="Choose a subject" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {studySubjects.map(name => (
          <button key={name} onClick={() => { if (name !== subject) reset(name) }} aria-pressed={subject === name} className={`min-w-0 rounded-xl border px-3 py-3 text-sm font-bold transition-colors ${subject === name ? 'border-[#0A192F] bg-[#0A192F] text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'}`}>
            {name}<span className="block text-xs font-medium opacity-75">{bank[name].length} questions</span>
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-600">
          <span>{complete ? 'Completed' : `Question ${index + 1} of ${questions.length}`}</span>
          <span aria-live="polite">Correct: {score}/{answers.length}</span>
        </div>
        <progress aria-label="Questions answered" value={answers.length} max={questions.length} className="mt-3 h-2 w-full accent-[#B8212E]" />
        {complete ? (
          <div className="py-8 text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-slate-900">Practice complete</h2>
            <p className="mt-2 text-lg text-slate-700">You answered {score} out of {questions.length} correctly.</p>
            <button onClick={() => reset()} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-3 font-bold text-white"><RotateCcw className="h-4 w-4" /> Try again</button>
          </div>
        ) : (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-[#0A192F] sm:text-2xl">{questions[index].prompt}</h2>
            <div className="mt-5 grid gap-3" aria-label="Answer options">
              {questions[index].options.map((option, i) => (
                <button key={i} onClick={() => choose(i)} disabled={selected !== undefined} className={`w-full rounded-xl border p-3 text-left text-sm font-semibold sm:p-4 sm:text-base ${selected !== undefined && i === questions[index].answer ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : selected === i ? 'border-red-400 bg-red-50 text-red-900' : 'border-slate-200 bg-slate-50 text-slate-800 enabled:hover:border-slate-500'}`}>
                  {String.fromCharCode(65 + i)}. {option}
                </button>
              ))}
            </div>
            {selected !== undefined && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4" role="status">
                <p className="font-bold text-slate-900">{selected === questions[index].answer ? 'Correct!' : 'Not quite. Here is why:'}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{questions[index].explanation}</p>
              </div>
            )}
            <div className="mt-6 flex items-center justify-between gap-2">
              <button onClick={() => reset()} className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"><RotateCcw className="h-4 w-4" /> Restart</button>
              <button disabled={selected === undefined} onClick={() => setIndex(i => i + 1)} className="inline-flex items-center gap-2 rounded-xl bg-[#B8212E] px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{index === questions.length - 1 ? 'Results' : 'Next question'} <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
