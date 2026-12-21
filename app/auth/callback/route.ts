import { NextResponse } from 'next/server'
import { safeReturnPath } from '@/lib/data/safeReturnPath'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = safeReturnPath(searchParams.get('next'))

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      // Avoid trusting a forwarded host supplied by the request.
      return NextResponse.redirect(new URL(next, origin))
    }
  }

  // Return user to login page with error context
  return NextResponse.redirect(`${origin}/login?error=Could%20not%20authenticate`)
}
