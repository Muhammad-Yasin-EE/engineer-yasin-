import {NextResponse} from 'next/server'
import {createAdminClient} from '@/lib/supabase/admin'
import {requireAdmin} from '@/lib/supabase/require-admin'
import sharp from 'sharp'
export const runtime='nodejs'
export const dynamic='force-dynamic'
const PREFIX='cms-education'
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}})
const supported=['image/jpeg','image/png','image/webp']
export async function GET(request:Request){
  const denied=await requireAdmin();if(denied)return denied
  try{
    const page=Math.max(0,Math.min(500,Number(new URL(request.url).searchParams.get('page'))||0))
    const bucket=createAdminClient().storage.from('portal-images')
    const {data,error}=await bucket.list(PREFIX,{limit:40,offset:page*40,sortBy:{column:'created_at',order:'desc'}})
    if(error)throw error
    const files=(data||[]).filter(f=>f.id&&/^[a-z0-9-]+\.webp$/i.test(f.name)).map(f=>({name:f.name,url:bucket.getPublicUrl(PREFIX+'/'+f.name).data.publicUrl,bytes:f.metadata?.size??null,createdAt:f.created_at}))
    return json({files,hasMore:data?.length===40})
  }catch{return json({error:'Media library unavailable.'},503)}
}
export async function POST(request:Request){
  const denied=await requireAdmin();if(denied)return denied
  if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Invalid request origin.'},403)
  try{
    const file=(await request.formData()).get('file')
    if(!(file instanceof File)||file.size<1||file.size>4*1024*1024||!supported.includes(file.type))return json({error:'Choose a JPEG, PNG or WebP under 4 MB.'},400)
    let image:Buffer
    try{
      const processor=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:24000000,failOn:'error'})
      const info=await processor.metadata()
      if(!['jpeg','png','webp'].includes(info.format||''))throw new Error('Unsupported')
      image=await processor.rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toBuffer()
    }catch{return json({error:'Image is invalid, unsupported or too large.'},400)}
    if(image.length>4*1024*1024)return json({error:'Optimized image exceeds storage limit.'},400)
    const name=crypto.randomUUID()+'.webp',path=PREFIX+'/'+name
    const bucket=createAdminClient().storage.from('portal-images')
    const {error}=await bucket.upload(path,image,{contentType:'image/webp',cacheControl:'31536000',upsert:false})
    if(error)throw error
    return json({name,url:bucket.getPublicUrl(path).data.publicUrl,bytes:image.length,createdAt:new Date().toISOString()},201)
  }catch{return json({error:'Image upload failed.'},503)}
}
