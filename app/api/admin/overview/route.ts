import {NextResponse} from 'next/server'
import {requireAdmin} from '@/lib/supabase/require-admin'
import {createAdminClient} from '@/lib/supabase/admin'
export const dynamic='force-dynamic'
export async function GET(){
  const denied=await requireAdmin();if(denied)return denied
  try{
    const db=createAdminClient()
    const start=new Date();start.setUTCDate(start.getUTCDate()-29)
    const [profiles,views]=await Promise.all([
      db.from('profiles').select('id',{count:'exact',head:true}),
      db.from('learning_pageviews').select('day,section,views').gte('day',start.toISOString().slice(0,10)).order('day')
    ])
    return NextResponse.json({profiles:profiles.error?null:profiles.count,views:views.error?null:views.data},{headers:{'Cache-Control':'no-store'}})
  }catch{return NextResponse.json({error:'Overview unavailable.'},{status:503})}
}
