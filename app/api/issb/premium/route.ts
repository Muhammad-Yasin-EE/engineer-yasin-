import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { PREMIUM_PACKS } from '@/lib/issb/premium-content'
import { evaluateBatch, type Lang } from '@/lib/ai/practice-engine'
import { getIssbPlan, type Scope } from '@/lib/issb/plans'
export const dynamic='force-dynamic'
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
export async function GET(){
 try{
  const s=await createClient(),{data:{user}}=await s.auth.getUser()
  if(!user)return reply({error:'Sign in to view your premium account.'},401)
  const a=createAdminClient()
  const [access,grants,reports,profile,orders]=await Promise.all([
   a.rpc('issb_current_scopes',{target_user:user.id}),
   a.from('issb_entitlements').select('id,plan_id,activated_at,expires_at,revoked_at,order_id').eq('user_id',user.id).order('activated_at',{ascending:false}),
   a.from('issb_premium_reports').select('id,scope,pack_id,score,report,created_at').eq('user_id',user.id).order('created_at',{ascending:false}).limit(100),
   a.from('profiles').select('premium_plan,premium_expiry,is_admin').eq('id',user.id).maybeSingle(),
   a.from('orders').select('id,status,created_at,order_items(item_id)').eq('user_id',user.id).eq('status','payment_submitted')
  ])
  if([access,grants,reports,profile,orders].some(x=>x.error))return reply({error:'Unable to load your account. Please retry.'},503)
  const scopes=(access.data||[]) as Scope[]
  return reply({scopes,grants:grants.data,history:reports.data,legacy:profile.data,pending:orders.data?.filter(o=>o.order_items?.some((i:{item_id:string})=>getIssbPlan(i.item_id))),packs:PREMIUM_PACKS.filter(p=>scopes.includes(p.scope))})
 }catch{return reply({error:'Unable to load your account.'},503)}
}
export async function POST(request:Request){
 try{
  const s=await createClient(),{data:{user}}=await s.auth.getUser()
  if(!user)return reply({error:'Sign in first.'},401)
  const body=await request.json()
  const pack=PREMIUM_PACKS.find(p=>p.id===body?.packId)
  if(!pack||!['en','ur','roman'].includes(body.lang)||!Array.isArray(body.answers)||body.answers.length!==pack.prompts.length||!body.answers.every((x:unknown)=>typeof x==='string'&&x.length<=2000)||!body.answers.some((x:string)=>x.trim()))return reply({error:'Provide at least one response; maximum 2,000 characters per response.'},400)
  const a=createAdminClient(),{data:scopes,error}=await a.rpc('issb_current_scopes',{target_user:user.id})
  if(error)return reply({error:'Unable to confirm access.'},503)
  if(!scopes?.includes(pack.scope))return reply({error:'This track is locked or your pass expired.'},403)
  const {report,reports}=evaluateBatch(pack.kind,pack.prompts,body.answers,body.lang as Lang)
  const {data:id,error:saveError}=await a.rpc('save_issb_premium_report',{target_user:user.id,target_scope:pack.scope,target_pack:pack.id,result:{report,reports,title:pack.title,lang:body.lang},result_score:report.score})
  if(saveError){if(saveError.message.includes('Daily report limit'))return reply({error:'Daily limit of 30 saved evaluations reached. Try again later.'},429);if(saveError.message.includes('access expired'))return reply({error:'This track is locked or your pass expired.'},403);return reply({error:'Unable to save report. Retry without paying again.'},503)}
  return reply({id,report,reports})
 }catch{return reply({error:'Unable to evaluate this attempt.'},400)}
}
