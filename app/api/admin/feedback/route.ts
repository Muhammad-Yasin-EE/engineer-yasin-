import {NextResponse} from 'next/server'
import {requireAdmin} from '@/lib/supabase/require-admin'
import {createAdminClient} from '@/lib/supabase/admin'
import {feedbackCategories,feedbackSections} from '@/lib/cms/feedback'
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}})
export const dynamic='force-dynamic'
export async function GET(request:Request){
 const denied=await requireAdmin();if(denied)return denied
 try{
 const url=new URL(request.url);const page=Number(url.searchParams.get('page')||0);if(!Number.isSafeInteger(page)||page<0||page>10000)return json({error:'Invalid page.'},400)
 const db=createAdminClient();let query=db.from('learning_feedback').select('id,created_at,section,category,rating,message,reviewed',{count:'exact'}).order('created_at',{ascending:false}).order('id',{ascending:false})
 const category=url.searchParams.get('category');const section=url.searchParams.get('section')
 if(category&&!feedbackCategories.includes(category as never))return json({error:'Invalid category.'},400)
 if(section&&!feedbackSections.includes(section as never))return json({error:'Invalid section.'},400)
 if(category)query=query.eq('category',category)
 if(section)query=query.eq('section',section)
 if(url.searchParams.get('unreviewed')==='true')query=query.eq('reviewed',false)
 const [items,total,unreviewed]=await Promise.all([query.range(page*40,page*40+39),db.from('learning_feedback').select('id',{count:'exact',head:true}),db.from('learning_feedback').select('id',{count:'exact',head:true}).eq('reviewed',false)])
 if(items.error||total.error||unreviewed.error)return json({error:'Feedback inbox unavailable.'},503)
 return json({items:items.data,count:items.count,total:total.count,unreviewed:unreviewed.count})
 }catch{return json({error:'Feedback inbox unavailable.'},503)}
}
export async function PATCH(request:Request){
 const denied=await requireAdmin();if(denied)return denied
 if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Invalid origin.'},403)
 try{
 const text=await request.text();if(text.length>512)return json({error:'Invalid request.'},400)
 const {id,reviewed}=JSON.parse(text);if(typeof id!=='string'||!/^[0-9a-f-]{36}$/i.test(id)||typeof reviewed!=='boolean')return json({error:'Invalid update.'},400)
 const {data,error}=await createAdminClient().from('learning_feedback').update({reviewed}).eq('id',id).select('id').maybeSingle()
 if(error)return json({error:'Could not update feedback.'},503);if(!data)return json({error:'Feedback not found.'},404);return json({ok:true})
 }catch{return json({error:'Invalid update.'},400)}
}
