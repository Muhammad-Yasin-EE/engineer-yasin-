import {NextResponse} from 'next/server'
import {revalidateTag} from 'next/cache'
import {requireAdmin} from '@/lib/supabase/require-admin'
import {readCmsDocument,writeCmsDocument,CMS_CACHE_TAG} from '@/lib/cms/store'
import {academicEditorView,updateAcademicGuide} from '@/lib/cms/academicEditor'
export const dynamic='force-dynamic'
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
export async function GET(){
 const denied=await requireAdmin();if(denied)return denied
 try{return json(academicEditorView(await readCmsDocument()))}catch{return json({error:'Could not read academic guides.'},503)}
}
export async function POST(request:Request){
 const denied=await requireAdmin();if(denied)return denied
 if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Request origin not allowed.'},403)
 if(request.headers.get('content-type')?.split(';')[0]!=='application/json')return json({error:'Expected JSON.'},415)
 let input:unknown
 try{
  if(Number(request.headers.get('content-length'))>200000)return json({error:'Request too large.'},413)
  const reader=request.body?.getReader();if(!reader)return json({error:'Missing request.'},400)
  let size=0;const parts:Uint8Array[]=[]
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>200000){await reader.cancel();return json({error:'Request too large.'},413)}parts.push(value)}
  const bytes=new Uint8Array(size);let offset=0;for(const part of parts){bytes.set(part,offset);offset+=part.length}
  input=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
 }catch{return json({error:'Invalid request.'},400)}
 if(!input||typeof input!=='object'||Array.isArray(input))return json({error:'Invalid request.'},400)
 const {action,version,guide}=input as Record<string,unknown>
 if((action!=='save'&&action!=='publish')||typeof version!=='number'||!Number.isSafeInteger(version)||version<0||Object.keys(input).some(k=>!['action','version','guide'].includes(k)))return json({error:'Invalid action.'},400)
 try{
  const current=await readCmsDocument()
  if(current.version!==version)return json({error:'Another CMS edit exists. Reload before saving.'},409)
  let next
  try{next=updateAcademicGuide(current,action,guide)}catch(e){return json({error:e instanceof Error?e.message:'Invalid guide.'},400)}
  if(!await writeCmsDocument(version,next))return json({error:'Another CMS edit exists. Reload before saving.'},409)
  if(action==='publish'){try{revalidateTag(CMS_CACHE_TAG,{expire:0})}catch{/* Cache expires in 60 seconds. */}}
  return json(academicEditorView(next))
 }catch{return json({error:'Could not save academic guide. No success was recorded.'},503)}
}
