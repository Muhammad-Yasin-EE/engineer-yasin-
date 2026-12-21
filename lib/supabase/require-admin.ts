import { NextResponse } from 'next/server'
import { createClient } from './server'

/** Enforce authorization at the endpoint, not just on the admin UI. */
export async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Please sign in.' }, { status: 401 })
  }
  const { data: profile, error } = await supabase
    .from('profiles').select('is_admin').eq('id', user.id).single()
  if (error || profile?.is_admin !== true) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 })
  }
  return null
}
