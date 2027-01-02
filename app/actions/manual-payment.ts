'use server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { UUID_PATTERN, generatedIdForQuizTitle } from '@/lib/data/practiceQuiz'
import { getIssbPlan } from '@/lib/issb/plans'
import { getPriceForService } from '@/lib/data/servicePricing'

export async function validateIssbCart(ids:string[]){
  if(!Array.isArray(ids)||ids.length>50||!ids.every(id=>typeof id==='string'&&UUID_PATTERN.test(id)))return {error:'Invalid cart.'}
  const plans=ids.map(getIssbPlan).filter(p=>p!==undefined)
  if(!plans.length)return {}
  const supabase=await createClient()
  const {data:{user}}=await supabase.auth.getUser()
  if(!user)return {error:'Please sign in.'}
  if(plans.filter(p=>p.days!==null).length>1 || (plans.length>1&&plans.some(p=>p.code==='complete')))return {error:'Choose only one pass and do not combine the complete bundle with other plans.'}
  const admin=createAdminClient()
  const {data:owned,error}=await admin.from('issb_entitlements').select('plan_id').eq('user_id',user.id).is('revoked_at',null).is('expires_at',null)
  const {data:pending,error:pendingError}=await admin.from('orders').select('order_items(item_id)').eq('user_id',user.id).eq('status','payment_submitted')
  const {data:prices,error:priceError}=await admin.from('issb_plans').select('id,price,active').in('id',plans.map(p=>p.id))
  if(error||pendingError||priceError||prices?.length!==plans.length||plans.some(p=>!prices?.some(row=>row.id===p.id&&row.active&&Number(row.price)===p.price)))return {error:'Unable to confirm current plans and prices. Do not transfer yet.'}
  const scopes=new Set(owned?.flatMap(e=>getIssbPlan(e.plan_id)?.scopes||[]))
  if(plans.some(p=>p.scopes.every(scope=>scopes.has(scope))))return {error:'You already own lifetime digital access to this plan. Remove it from your cart.'}
  if(pending?.some(o=>o.order_items?.some((i:{item_id:string})=>plans.some(p=>p.id===i.item_id))))return {error:'A matching payment is already awaiting review. Do not pay twice; check My Orders.'}
  return {}
}

export async function submitManualPayment(input:{
  items:string[]; quotedTotal:number; method:string; reference:string; proofPath:string
}){
  try{
    const supabase=await createClient()
    const {data:{user}}=await supabase.auth.getUser()
    if(!user) return {error:'Please sign in before submitting a payment.'}
    if(!input || !Array.isArray(input.items) || input.items.length<1 || input.items.length>50 ||
      !input.items.every(id=>typeof id==='string'&&UUID_PATTERN.test(id)) ||
      new Set(input.items).size!==input.items.length || !Number.isFinite(input.quotedTotal) ||
      !['JazzCash','EasyPaisa','NayaPay','SadaPay','ABL Bank','Allied Bank Limited (ABL)'].includes(input.method) ||
      typeof input.reference!=='string' || input.reference.trim().length<3 || input.reference.length>120 ||
      typeof input.proofPath!=='string' || !input.proofPath.startsWith(user.id+'/') ||
      input.proofPath.split('/').length!==2) return {error:'Check the payment submission details.'}
    const check=await validateIssbCart(input.items)
    if(check.error)return {error:check.error,orderId:undefined}
    const admin=createAdminClient()
    const planIds=input.items.filter(id=>getIssbPlan(id))
    const {data:plans,error:planError}=planIds.length?await admin.from('issb_plans').select('id,price,active').in('id',planIds):{data:[],error:null}
    if(planError||!plans||plans.length!==planIds.length||plans.some(p=>!p.active))return {error:'An ISSB plan is unavailable.'}
    const {data:catalog,error}=await admin.from('items').select('id,type,price,resource_type,category').in('id',input.items)
    if(error||!catalog) return {error:'Some items are no longer available. Please review your cart.'}
    const remaining=input.items.filter(id=>!catalog.some(item=>item.id===id)&&!plans.some(p=>p.id===id))
    const {data: quizzes,error: quizError}=remaining.length
      ? await admin.from('quizzes').select('id,title,is_paid,price').in('id',remaining)
      : {data:[],error:null}
    if(quizError||!quizzes||quizzes.length!==remaining.length||quizzes.some(q=>q.is_paid!==true)) return {error:'Some items are no longer available for purchase.'}
    for(const quiz of quizzes){
      if(!generatedIdForQuizTitle(quiz.title)){
        const {count,error}=await admin.from('quiz_questions').select('id',{count:'exact',head:true}).eq('quiz_id',quiz.id)
        if(error||!count)return {error:'A selected quiz has no available questions. Please remove it from your cart.'}
      }
    }
    const priced=[...catalog.map(item=>({item_id:item.id,price:item.resource_type==='service'?getPriceForService(item.category,item.id):item.type==='premium'?Number(item.price):0})),
      ...quizzes.map(q=>({item_id:q.id,price:Number(q.price)})),...plans.map(p=>({item_id:p.id,price:Number(p.price)}))]
    if(priced.some(item=>!Number.isFinite(item.price)||item.price<=0)) return {error:'Some items cannot be purchased.'}
    const total=Math.round(priced.reduce((sum,item)=>sum+item.price,0)*100)/100
    if(Math.abs(total-input.quotedTotal)>0.01) return {error:'Prices changed. Contact support before submitting another payment.'}
    const filename=input.proofPath.split('/')[1]
    const {data:files,error:proofError}=await admin.storage.from('payment-proofs').list(user.id,{search:filename,limit:50})
    if(proofError||!files?.some(file=>file.name===filename)) return {error:'Payment receipt was not uploaded successfully.'}
    const {data,error:insertError}=await admin.rpc('create_portal_order',{
      buyer:user.id, total, method:input.method==='Allied Bank Limited (ABL)'?'ABL Bank':input.method, reference:input.reference.trim(), proof:input.proofPath, lines:priced,
    })
    if(insertError||!data){ console.error('Order submission failed',insertError);return {error:'Unable to record payment. Contact support with your transaction reference before retrying.'} }
    return {orderId:String(data)}
  }catch(error){ console.error('Payment submission failed',error);return {error:'Unable to submit payment. Do not pay again; contact support.'} }
}
