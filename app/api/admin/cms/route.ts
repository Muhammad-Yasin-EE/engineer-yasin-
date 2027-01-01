import { NextResponse } from 'next/server'
import {revalidateTag} from 'next/cache'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { readCmsDocument, writeCmsDocument, CMS_CACHE_TAG } from '@/lib/cms/store'
import { nextDocument } from '@/lib/cms/model'

export const dynamic='force-dynamic'
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}})
export async function GET(){
  const denied=await requireAdmin();if(denied)return denied
  try{return json(await readCmsDocument())}catch{return json({error:'Could not load CMS. Check database connection.'},503)}
}
export async function POST(request:Request){
  const denied=await requireAdmin();if(denied)return denied
  if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Request origin not allowed.'},403)
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Expected JSON request.'},415)
  let input:any
  try{const text=await request.text();if(text.length>200000)return json({error:'Content too large'},413);input=JSON.parse(text)}catch{return json({error:'Invalid request'},400)}
  if(!input||!['save','publish','restore'].includes(input.action)||!Number.isInteger(input.version))return json({error:'Invalid action'},400)
  try{
    const current=await readCmsDocument()
    if(current.version!==input.version)return json({error:'A newer edit exists. Reload CMS before saving.'},409)
    let next
    try{next=nextDocument(current,input.action,input.settings,input.index)}catch(e){return json({error:e instanceof Error?e.message:'Invalid content'},400)}
    if(!(await writeCmsDocument(current.version,next)))return json({error:'Another edit was saved. Reload before retrying.'},409)
    if(input.action==='publish'){try{revalidateTag(CMS_CACHE_TAG,{expire:0})}catch{/* Published content refreshes when the 60-second cache expires. */}}
    return json(next)
  }catch{return json({error:'Could not save CMS. No success was recorded.'},503)}
}
