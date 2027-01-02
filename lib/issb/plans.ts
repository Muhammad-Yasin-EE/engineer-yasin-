export type Scope = 'psychology' | 'gto' | 'deputy'
export type PlanCode = 'weekly' | 'monthly' | 'psychology' | 'gto' | 'deputy' | 'complete'
export type IssbPlan = { id:string; code:PlanCode; title:string; price:number; days:number|null; scopes:Scope[]; features:string[] }
export const ISSB_PLANS: IssbPlan[] = [
 {id:'5da6c100-7dce-4eb7-8d50-000000000001',code:'weekly',title:'Weekly Pass',price:550,days:7,scopes:['psychology','gto','deputy'],features:['All three premium practice tracks','Timed structured practice packs','Account-based reports and progress history']},
 {id:'5da6c100-7dce-4eb7-8d50-000000000002',code:'monthly',title:'Monthly Pro',price:1600,days:30,scopes:['psychology','gto','deputy'],features:['All three premium practice tracks','Timed practice and saved detailed feedback','30 days of access; export your progress']},
 {id:'5da6c100-7dce-4eb7-8d50-000000000003',code:'psychology',title:'Psychology Coaching',price:2500,days:null,scopes:['psychology'],features:['Psychology premium practice packs','WAT, SCT, SRT, TAT, self-description and pointer-story drills','Saved practice reports; arrange individual coaching with support']},
 {id:'5da6c100-7dce-4eb7-8d50-000000000004',code:'gto',title:'GTO Tasks Coaching',price:3500,days:null,scopes:['gto'],features:['Premium group communication and planning practice','Discussion, lecturate, teamwork and reflection drills','Saved practice reports; arrange coaching with support']},
 {id:'5da6c100-7dce-4eb7-8d50-000000000005',code:'deputy',title:'Deputy President Interview Prep',price:2000,days:null,scopes:['deputy'],features:['Premium interview and personal-reflection practice packs','Structured response review and account-based reports','Arrange human mock interview times with support']},
 {id:'5da6c100-7dce-4eb7-8d50-000000000006',code:'complete',title:'Complete ISSB Premium Prep',price:7500,days:null,scopes:['psychology','gto','deputy'],features:['All three premium tracks and practice packs','Saved report history and export','Arrange coaching sessions separately with support']},
]
export const getIssbPlan = (idOrCode:string) => ISSB_PLANS.find(p=>p.id===idOrCode||p.code===idOrCode)
export const SCOPE_LABELS:Record<Scope,string> = {psychology:'Psychology',gto:'Group-task preparation',deputy:'Deputy President interview'}
