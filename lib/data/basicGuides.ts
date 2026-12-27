import type {CmsPage} from '../cms/model'
function guide(id:string,title:string,description:string,sections:[string,string][]):CmsPage{
 return {id:'starter-'+id,slug:id,title,description,blocks:sections.flatMap(([heading,text],i)=>[{id:id+'-h-'+i,kind:'heading' as const,text:heading,url:''},{id:id+'-t-'+i,kind:'text' as const,text,url:''}])}
}
export const starterGuides:CmsPage[]=[
 guide('weekly-study-plan','How to build a weekly academic study plan','A manageable way to organize coursework, revision and practice.',[
 ['Start with your subjects','List the classes or units you need to study. Identify which deadlines are coming first and which topics you find difficult. Choose a small, realistic task for each day rather than trying to cover everything at once.'],
 ['Make each session specific','Replace “study mathematics” with “solve five practice problems and check the solutions.” Put an optional date next to each task in the study desk. Leave time for sleep, meals and rest.'],
 ['Review and adjust','At the end of the week, note what you understand and where you still need help. Move unfinished tasks to a realistic date. A good plan is one you can adjust, not a reason to punish yourself.']
 ]),
 guide('scholarship-application-checklist','Scholarship application checklist','A general checklist for checking funding opportunities and preparing academic documents.',[
 ['Start with the official provider','Read the provider’s current announcement. Confirm eligible degrees, nationality, study level, deadlines and the expenses that are covered before you plan an application. Do not rely only on social-media posts.'],
 ['Organize documents locally','Make a checklist of transcripts, certificates, statements and references requested by the provider. Keep any identity and financial records private, and upload them only when genuinely required through the provider’s verified application portal.'],
 ['Track dates and verify submission','Record the provider’s confirmed deadline in the scholarship tracker. Work ahead, review required fields, and retain the confirmation number or receipt securely. Funding decisions depend on the provider; a saved deadline is not an application.']
 ]),
 guide('learning-from-worked-examples','Learn mathematics and science from worked examples','A practical process for studying equations, checking units and solving problems independently.',[
 ['Understand the question','Write down the given quantities, the unknown and their units. Draw a simple diagram when it helps. Identify the relevant concept before looking for a formula.'],
 ['Explain each step','Work through a solved example and explain the purpose of each step. Check the units and dimensions, then cover the solution and try the problem again independently.'],
 ['Practise a variation','Change one input or condition and predict the effect before calculating. Check whether your answer is reasonable. Write down the mistake you made and revisit it during your next revision session.']
 ])
]
export function learningPages(published:CmsPage[]=[]):CmsPage[]{
 return [...published,...starterGuides.filter(s=>!published.some(p=>p.slug===s.slug||p.id===s.id))]
}
