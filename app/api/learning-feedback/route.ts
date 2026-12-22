import {NextResponse} from 'next/server'
import {createAdminClient} from '@/lib/supabase/admin'
import {validateFeedback} from '@/lib/cms/feedback'
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}})
export async function POST(request:Request){
 if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Invalid request origin.'},403)
 if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Expected JSON.'},415)
 if(Number(request.headers.get('content-length')||0)>4096)return json({error:'Feedback is too long.'},413)
 let input
 try {const text=await request.text();if(text.length>4096)return json({error:'Feedback is too long.'},413);input=validateFeedback(JSON.parse(text))}catch(e){return json({error:e instanceof Error?e.message:'Invalid feedback.'},400)}
 try {const {data,error}=await createAdminClient().rpc('submit_learning_feedback',{p_section:input.section,p_category:input.category,p_rating:input.rating,p_message:input.message});if(error)return json({error:'Feedback is temporarily unavailable.'},503);if(data!==true)return json({error:'The feedback limit has been reached. Please try another day.'},429);return json({ok:true},201)}catch{return json({error:'Feedback is temporarily unavailable.'},503)}
}
