'use client'

import { useState } from 'react'
import { originalPractice, practiceTopics } from '@/lib/data/originalPractice'
import { CheckCircle2, ArrowRight, RotateCcw, BookOpen } from 'lucide-react'

export default function FreePractice() {
  const [topic, setTopic] = useState<string>('All topics')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)
  const questions = originalPractice.filter(q => topic === 'All topics' || q.topic === topic)
  const q = questions[index]
  const selected = answers[q.id]
  const answered = selected !== undefined
  const correct = questions.filter(item => answers[item.id] === item.answer).length
  const done = questions.filter(item => answers[item.id] !== undefined).length
  const reset = (nextTopic = topic) => { setTopic(nextTopic); setIndex(0); setAnswers({}); setFinished(false) }
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap gap-2" aria-label="Practice topics">
        {['All topics', ...practiceTopics].map(t => (
          <button key={t} type="button" aria-pressed={topic === t} onClick={() => reset(t)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold border transition-colors ${topic === t ? 'bg-[#0A192F] text-white border-[#0A192F]' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'}`}>{t}</button>
        ))}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-slate-600">
          <span>{done}/{questions.length} answered</span><span>{correct} correct</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={done} aria-valuemax={questions.length} aria-valuemin={0} aria-label="Progress">
          <div className="h-full rounded-full bg-emerald-600 transition-all" style={{width: (done / questions.length * 100) + '%'}} />
        </div>
        {finished ? (
          <div className="mt-8 space-y-5">
            <h2 className="text-2xl font-black text-[#0A192F]">Practice complete</h2>
            <p className="text-4xl font-black text-emerald-700">{correct}/{questions.length}</p>
            <p className="text-slate-600">Review the explanations below, then try another topic or start again.</p>
            <ul className="grid gap-3">
              {questions.map(item => <li key={item.id} className="rounded-xl border border-slate-200 p-4">
                <p className="font-semibold">{answers[item.id] === item.answer ? 'Correct' : 'Review'} — {item.prompt}</p>
                <p className="mt-1 text-sm text-slate-700">Answer: {item.options[item.answer]}. {item.explanation}</p>
              </li>)}
            </ul>
            <button type="button" onClick={() => reset()} className="inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-3 font-bold text-white"><RotateCcw size={16}/> Try again</button>
          </div>
        ) : (
          <div className="mt-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{q.topic} · Question {index + 1}</p>
            <h2 className="text-xl sm:text-2xl font-black text-[#0A192F]">{q.prompt}</h2>
            <div className="grid gap-3">
              {q.options.map((option,i) => <button key={i} type="button" disabled={answered} onClick={() => setAnswers(previous => ({...previous, [q.id]:i}))}
                className={`min-h-12 w-full rounded-xl border px-4 py-3 text-left text-sm sm:text-base font-semibold ${answered && i === q.answer ? 'border-emerald-400 bg-emerald-50 text-emerald-900' : answered && i === selected ? 'border-rose-400 bg-rose-50 text-rose-900' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'}`}>{String.fromCharCode(65+i)}. {option}</button>)}
            </div>
            {answered && <div aria-live="polite" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-bold text-[#0A192F] flex items-center gap-2">{selected === q.answer ? <CheckCircle2 size={18} className="text-emerald-700"/> : <BookOpen size={18}/>} {selected === q.answer ? 'Correct!' : 'Review this explanation'}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{q.explanation}</p>
            </div>}
            <button type="button" disabled={!answered} onClick={() => { if(index + 1 === questions.length) setFinished(true); else setIndex(i => i+1) }} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-3 font-bold text-white disabled:opacity-40">
              {index+1 === questions.length ? 'View results' : 'Next question'} <ArrowRight size={16}/>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
