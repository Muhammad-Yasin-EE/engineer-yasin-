import { NextResponse } from 'next/server'
import { safeReturnPath } from '@/lib/data/safeReturnPath'
import { createClient } from '@/lib/supabase/server'
import { RECOVERY_COOKIE, RECOVERY_PATH } from '@/lib/data/authFlow'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const tokenHash = searchParams.get('token_hash')
  const next = safeReturnPath(searchParams.get('next'))
  const recovery = next === RECOVERY_PATH || searchParams.get('type') === 'recovery'
  const response = (path:string) => NextResponse.redirect(new URL(path, origin), {headers:{'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}})

  try {
    if (recovery && tokenHash && searchParams.get('type') === 'recovery') {
      const supabase = await createClient()
      const {data,error} = await supabase.auth.verifyOtp({token_hash:tokenHash,type:'recovery'})
      if (!error && data.user && data.session) return recovered(data.user.id)
    } else if (code) {
      const supabase = await createClient()
      const {data,error} = await supabase.auth.exchangeCodeForSession(code)
      if (!error && data.user && data.session) {
        const isRecovery = 'redirectType' in data && data.redirectType === 'recovery'
        if (isRecovery) return recovered(data.user.id)
        if (!recovery) return response(next)
      }
    }
  } catch {
    // Do not expose auth codes, tokens or provider internals.
  }

  const failed = response(recovery ? '/forgot-password?error=invalid-link' : '/login?error=authentication')
  if(recovery)failed.cookies.set(RECOVERY_COOKIE,'',{path:'/',maxAge:0})
  return failed

  function recovered(userId:string){
    const reset = response(RECOVERY_PATH)
    reset.cookies.set(RECOVERY_COOKIE,userId,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:15*60})
    return reset
  }
}
