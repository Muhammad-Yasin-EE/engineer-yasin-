import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/supabase/require-admin'
import { createAdminClient } from '@/lib/supabase/admin'
import { UUID_PATTERN } from '@/lib/data/practiceQuiz'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const denied = await requireAdmin()
  if (denied) return denied
  const orderId = new URL(request.url).searchParams.get('orderId')
  if (!orderId || !UUID_PATTERN.test(orderId)) {
    return NextResponse.json({error:'Invalid order ID'}, {status:400})
  }
  const admin = createAdminClient()
  const {data: order,error} = await admin.from('orders')
    .select('user_id,proof_image_url').eq('id',orderId).maybeSingle()
  if (error || !order?.proof_image_url) {
    return NextResponse.json({error:'Receipt unavailable'}, {status:404})
  }
  let path = String(order.proof_image_url)
  // Legacy records may include a public storage URL rather than a bucket path.
  try {
    if (/^https?:\/\//i.test(path)) {
      const url = new URL(path)
      const base = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!)
      const prefix = '/storage/v1/object/public/payment-proofs/'
      if (url.origin !== base.origin || !url.pathname.startsWith(prefix)) throw new Error('Invalid receipt URL')
      path = decodeURIComponent(url.pathname.slice(prefix.length))
    }
    if (!path.startsWith(order.user_id+'/') || path.includes('..')) throw new Error('Invalid receipt path')
  } catch {
    return NextResponse.json({error:'Receipt unavailable'}, {status:404})
  }
  const {data,error:signedError} = await admin.storage.from('payment-proofs').createSignedUrl(path, 300)
  if (signedError || !data?.signedUrl) {
    return NextResponse.json({error:'Receipt unavailable'}, {status:404})
  }
  return NextResponse.redirect(data.signedUrl, {headers:{'Cache-Control':'private, no-store'}})
}
