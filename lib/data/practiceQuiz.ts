import { getUniqueAcademicQuestions, getUniqueNonVerbalQuestions, getUniqueVerbalQuestions } from './uniqueQuestionEngine'
import type { DiagramConfig } from '@/components/NonVerbalDiagram'

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

type Question = { id:number; question_text:string; options?:string[]; diagram?:DiagramConfig; correct_option_index:number; explanation:string }

function questionSignature(q:Question){
  if(!q.diagram) return q.question_text.trim().toLowerCase()
  return JSON.stringify([q.question_text,q.diagram.problemFigures,q.diagram.matrixGrid,
    q.diagram.optionFigures.map(o=>JSON.stringify(o)).sort()])
}

function seededNumber(value:string){
  let seed=0
  for(const char of value) seed=(Math.imul(seed,31)+char.charCodeAt(0))>>>0
  return seed
}

function fillQuestions(type:string, id:string, count:number, candidates:Question[]){
  const seen=new Set<string>()
  const questions:Question[]=[]
  const add=(q:Question)=>{
    if(questions.length>=count) return
    const signature=questionSignature(q)
    const choices=q.options||q.diagram?.optionFigures||[]
    if(seen.has(signature)||choices.length<4||new Set(choices.map(o=>JSON.stringify(o))).size!==choices.length||
       q.correct_option_index<0||q.correct_option_index>=choices.length) return
    seen.add(signature)
    questions.push({...q,id:questions.length+1})
  }
  candidates.forEach(add)

  // The older bank repeated the same small question pool. Fill missing slots
  // with deterministic, independently solvable practice items (not claimed as official papers).
  const seed=seededNumber(id)
  for(let n=0;questions.length<count&&n<1000;n++){
    const index=(seed+n)%4
    if(type==='non-verbal'){
      const start=10+(seed+n)%12
      const step=3+(Math.floor(seed/12)+Math.floor(n/12))%9
      const next=start+3*step
      const options=[next,next-1,next+2,next-step]
      const rotated=[...options.slice(index),...options.slice(0,index)]
      add({id:n,question_text:'Select the figure that continues the size progression.',
        diagram:{type:'series',problemFigures:[0,1,2].map(j=>({shapes:[{type:'circle',size:start+j*step}]})),
          optionFigures:rotated.map(size=>({shapes:[{type:'circle',size}]}))},
        correct_option_index:rotated.indexOf(next),explanation:`Each circle diameter increases by ${step}. The next diameter is ${next}.`})
    }else{
      const first=3+(seed%89)+n*3
      const step=2+(seed+n)%13
      const result=first+4*step
      const options=[result,result+1,result+step+1,result-1].map(String)
      const rotated=[...options.slice(index),...options.slice(0,index)]
      add({id:n,question_text:`Complete the series: ${first}, ${first+step}, ${first+2*step}, ${first+3*step}, ?`,
        options:rotated,correct_option_index:rotated.indexOf(String(result)),explanation:`Add ${step} in each step. The next term is ${result}.`})
    }
  }
  return questions
}

export function getGeneratedPracticeQuiz(id: string) {
  const special = /^non-verbal-intelligence-test-(\d+)$/i.exec(id)
  const match = /^([a-z0-9-]+?)-(non-verbal|verbal|academic)-test-(\d+)$/i.exec(id)
  if (!match && !special) return null
  const type = special ? 'non-verbal' : match![2].toLowerCase()
  const number = Number(special ? special[1] : match![3])
  if (!Number.isInteger(number) || number < 1 || number > (type==='academic'?25:20) || id.length > 200) return null
  const limitMinutes = type === 'academic' ? 25 : 30
  const count = type === 'academic' ? 50 : type === 'non-verbal' ? 64 : 84
  const candidates = type === 'non-verbal'
    ? getUniqueNonVerbalQuestions(number, count * 4, id)
    : type === 'verbal' ? getUniqueVerbalQuestions(number, count * 4, id)
    : getUniqueAcademicQuestions(number, count, id)
  const questions=fillQuestions(type,id,count,candidates)
  return {
    id, title: id.replace(/-/g, ' ').toUpperCase(),
    category: type === 'non-verbal' ? 'Non-Verbal Intelligence' : type === 'verbal' ? 'Verbal Intelligence' : 'Academic',
    description: `Timed practice test with ${questions.length} questions.`,
    limitMinutes, isNonVerbal: type === 'non-verbal', questions,
  }
}

export function scoreAnswers(questions: ReadonlyArray<{correct_option_index: number}>, answers: Record<number, number>) {
  return questions.reduce((score, q, i) => score + Number(answers[i] === q.correct_option_index), 0)
}

/** Match pre-seeded quiz metadata to the original deterministic practice route.
 * Do not invent a matching bank for unrelated database quiz titles. */
export function generatedIdForQuizTitle(title:string){
  const match=/^([a-z0-9 -]+?)\s+(non-verbal|verbal|academic)(?:\s+intelligence)?\s+test:\s*(\d+)$/i.exec(title.trim())
  if(!match) return null
  const course=match[1].trim().toLowerCase().replace(/ +/g,'-')
  const type=match[2].toLowerCase(), n=Number(match[3])
  if(n<1||n>(type==='academic'?25:20)||course.length>150) return null
  return `${course}-${type}-test-${n}`
}
export function databaseTitlesForGeneratedId(id:string){
  const special=/^non-verbal-intelligence-test-(\d+)$/i.exec(id)
  const match=/^([a-z0-9-]+?)-(non-verbal|verbal|academic)-test-(\d+)$/i.exec(id)
  if(!match&&!special)return []
  const course=special?'':match![1].toLowerCase()+' '
  const type=special?'non-verbal':match![2].toLowerCase()
  const n=Number(special?special[1]:match![3])
  return [`${course}${type} Test: ${n}`,`${course}${type} Intelligence Test: ${n}`]
}
