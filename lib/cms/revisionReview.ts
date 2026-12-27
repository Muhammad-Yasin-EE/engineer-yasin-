// Academic classroom subjects only. Stable content-based marks avoid index drift.
import type {ReviewMark} from './studyDesk'
export type RevisionSubject='English'|'Mathematics'|'General Science'
export type RevisionCard={prompt:string;options:readonly string[];answer:number;explanation:string}
export const revisionSubjects:RevisionSubject[]=['English','Mathematics','General Science']
export function revisionId(subject:RevisionSubject,card:RevisionCard):string{
 const text=JSON.stringify([card.prompt,card.options,card.answer,card.explanation])
 let hash=2166136261
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619)
 const key=subject==='General Science'?'science':subject.toLowerCase()
 return key+':'+(hash>>>0).toString(16).padStart(8,'0')
}
export function reviewQueue(subject:RevisionSubject,cards:readonly RevisionCard[],marks:Record<string,ReviewMark>,againOnly:boolean){
 const items=cards.map(card=>({card,id:revisionId(subject,card)}))
 return againOnly?items.filter(x=>marks[x.id]==='again'):items
}
