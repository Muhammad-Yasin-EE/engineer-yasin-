'use server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { UUID_PATTERN } from '@/lib/data/practiceQuiz'
import { getPriceForService } from '@/lib/data/servicePricing'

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
      !['JazzCash','EasyPaisa','NayaPay','SadaPay','ABL Bank'].includes(input.method) ||
      typeof input.reference!=='string' || input.reference.trim().length<3 || input.reference.length>120 ||
      typeof input.proofPath!=='string' || !input.proofPath.startsWith(user.id+'/') ||
      input.proofPath.split('/').length!==2) return {error:'Check the payment submission details.'}
    const admin=createAdminClient()
    const {data:catalog,error}=await admin.from('items').select('id,type,price,resource_type,category').in('id',input.items)
    if(error||catalog?.length!==input.items.length) return {error:'Some items are no longer available. Please review your cart.'}
    const priced=catalog.map(item=>({item_id:item.id,price:item.resource_type==='service'?getPriceForService(item.category,item.id):Number(item.price)}))
    if(priced.some(item=>!Number.isFinite(item.price)||item.price<=0)) return {error:'Some items cannot be purchased.'}
    const total=Math.round(priced.reduce((sum,item)=>sum+item.price,0)*100)/100
    if(Math.abs(total-input.quotedTotal)>0.01) return {error:'Prices changed. Contact support before submitting another payment.'}
    const filename=input.proofPath.split('/')[1]
    const {data:files,error:proofError}=await admin.storage.from('payment-proofs').list(user.id,{search:filename,limit:50})
    if(proofError||!files?.some(file=>file.name===filename)) return {error:'Payment receipt was not uploaded successfully.'}
    const {data,error:insertError}=await admin.rpc('create_portal_order',{
      buyer:user.id, total, method:input.method, reference:input.reference.trim(), proof:input.proofPath, lines:priced,
    })
    if(insertError||!data){ console.error('Order submission failed',insertError);return {error:'Unable to record payment. Contact support with your transaction reference before retrying.'} }
    return {orderId:String(data)}
  }catch(error){ console.error('Payment submission failed',error);return {error:'Unable to submit payment. Do not pay again; contact support.'} }
}
