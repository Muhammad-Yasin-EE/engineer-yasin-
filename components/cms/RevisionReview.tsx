'use client'
import {useState} from 'react'
import {studyQuestions} from '@/lib/data/generalStudyPractice'
import {revisionSubjects,reviewQueue,type RevisionSubject} from '@/lib/cms/revisionReview'
import {useLocalDesk} from './useLocalDesk'
const btn='min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-40'
export default function RevisionReview(){
 const {desk,loaded,update,storageError}=useLocalDesk()
 const [subject,setSubject]=useState<RevisionSubject>('Mathematics')
 const [againOnly,setAgainOnly]=useState(false)
 const [position,setPosition]=useState(0)
 const [revealed,setRevealed]=useState(false)
 const marks=desk.review||{}
 const all=reviewQueue(subject,studyQuestions[subject],marks,false)
 const queue=reviewQueue(subject,studyQuestions[subject],marks,againOnly)
 const index=Math.min(position,Math.max(queue.length-1,0)),entry=queue[index]
 const known=all.filter(x=>marks[x.id]==='known').length,again=all.filter(x=>marks[x.id]==='again').length
 function next(){setPosition(i=>queue.length?(i+1)%queue.length:0);setRevealed(false)}
 function mark(value:'known'|'again'){
  if(!entry||!loaded||!revealed)return
  update(d=>({...d,review:{...d.review,[entry.id]:value}}))
  if(againOnly&&value==='known'){setPosition(0);setRevealed(false)}else next()
 }
 return <section aria-labelledby="revision-title" className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
  <div><h3 id="revision-title" className="text-xl font-bold">Smart academic revision</h3><p className="mt-1 text-sm text-slate-600">Recall classroom concepts and revisit the cards you mark for more practice. Your progress stays in this browser.</p></div>
  <label className="block text-sm font-semibold">Subject<select className="mt-1 w-full min-w-0 rounded-lg border border-slate-300 bg-white p-3" value={subject} onChange={e=>{setSubject(e.target.value as RevisionSubject);setPosition(0);setRevealed(false)}}>{revisionSubjects.map(s=><option key={s}>{s}</option>)}</select></label>
  <div className="grid grid-cols-2 gap-2 text-sm"><div className="rounded-lg bg-emerald-50 p-3 text-emerald-900"><strong>{known}</strong> understood</div><div className="rounded-lg bg-amber-50 p-3 text-amber-900"><strong>{again}</strong> to revisit</div></div>
  <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5" checked={againOnly} onChange={e=>{setAgainOnly(e.target.checked);setPosition(0);setRevealed(false)}}/> Only cards I marked to revisit</label>
  {!loaded?<p role="status">Loading local progress…</p>:entry?<div className="space-y-3 rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-600" role="status">Card {index+1} of {queue.length}</p><p className="break-words text-lg font-bold">{entry.card.prompt}</p>{revealed?<div className="space-y-1 rounded-lg bg-white p-3"><p className="font-bold text-emerald-900">{entry.card.options[entry.card.answer]}</p><p className="break-words text-sm">{entry.card.explanation}</p></div>:<ul className="space-y-1 text-sm">{entry.card.options.map((option,i)=><li key={i}>{option}</li>)}</ul>}<div className="flex flex-wrap gap-2">{revealed?<><button className={btn} onClick={()=>mark('again')}>Review again</button><button className={btn} onClick={()=>mark('known')}>I understand</button></>:<button className={btn} onClick={()=>setRevealed(true)}>Show explanation</button>}<button className={btn} onClick={next}>Skip card</button></div></div>:<p role="status" className="text-sm text-slate-600">No cards to revisit in this subject. Turn off the filter to review all cards.</p>}
  {storageError&&<p className="text-sm text-rose-700" role="alert">Progress could not be saved in browser storage.</p>}
 </section>
}
