import {NextResponse} from 'next/server'
import {createAdminClient} from '@/lib/supabase/admin'
import {learningSections} from '@/lib/cms/analytics'
export async function POST(request:Request){
  if(request.headers.get('origin')!==new URL(request.url).origin)return new NextResponse(null,{status:403})
  if(!request.headers.get('content-type')?.startsWith('application/json'))return new NextResponse(null,{status:415})
  try{
    const text=await request.text()
    if(text.length>128)return new NextResponse(null,{status:400})
    const {section}=JSON.parse(text)
    if(!learningSections.includes(section))return new NextResponse(null,{status:400})
    const {error}=await createAdminClient().rpc('record_learning_pageview',{p_section:section})
    if(error)return new NextResponse(null,{status:503})
    return new NextResponse(null,{status:204})
  }catch{return new NextResponse(null,{status:400})}
}
