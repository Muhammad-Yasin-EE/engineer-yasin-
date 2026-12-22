import {studySubjects,type StudySubject,type StudyQuestion} from '../data/generalStudyPractice'
export type MockQuestion=StudyQuestion&{subject:StudySubject}
export type MockBank=Record<StudySubject,readonly StudyQuestion[]>
export function makeMock(bank:MockBank,random=Math.random):MockQuestion[]{
 const shuffle=<T,>(a:T[])=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 return shuffle(studySubjects.flatMap(subject=>shuffle([...bank[subject]]).slice(0,5).map(q=>({...q,subject}))))
}
export function gradeMock(questions:MockQuestion[],answers:Record<number,number>){
 return questions.reduce((result,q,i)=>{const selected=answers[i];if(selected===undefined)result.skipped++;else if(selected===q.answer)result.correct++;else result.incorrect++;return result},{correct:0,incorrect:0,skipped:0})
}
