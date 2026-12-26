import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request: Request) {
  let body: { email?: unknown } | null
  try { body = await request.json() } catch {
    return json({ error: 'Invalid request.' }, 400)
  }
  try {
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please enter a valid email address.' }, 400)
    }
    const { error } = await createAdminClient()
      .from('newsletter_subscribers')
      .insert({ email })

    // A public response must not disclose whether an address was previously subscribed.
    if (!error || error.code === '23505') {
      return json({ success: true, message: 'Your subscription request has been received.' })
    }
    return json({ error: 'Could not complete the subscription request.' }, 503)
  } catch {
    // Do not include addresses, database details or request bodies in error responses or logs.
    return json({ error: 'Could not complete the subscription request.' }, 503)
  }
}
