'use client'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {createClient} from '@/lib/supabase/client'
import {recoveryNotice,RECOVERY_PATH} from '@/lib/data/authFlow'
import {AuthCard,AuthNotice,authInput,authButton,authLink} from '@/components/auth/AuthCard'

export default function ForgotPasswordForm(){
  const [email,setEmail]=useState('')
  const [busy,setBusy]=useState(false)
  const [sent,setSent]=useState(false)
  const [error,setError]=useState('')
  useEffect(()=>{if(new URLSearchParams(window.location.search).has('error'))setError('This reset link could not be verified. Request a fresh link and open it in the same browser.')},[])
  async function submit(e:React.FormEvent){
    e.preventDefault()
    if(busy)return
    setBusy(true);setError('');setSent(false)
    try {
      const callback=new URL('/auth/callback',window.location.origin)
      callback.searchParams.set('next',RECOVERY_PATH)
      const {error}=await createClient().auth.resetPasswordForEmail(email.trim(),{redirectTo:callback.toString()})
      if(error){const notice=recoveryNotice(error.code,error.status);if(notice){setError(notice);return}}
      setSent(true)
    }catch{setError('Could not request a reset right now. Please try again later.')}
    finally{setBusy(false)}
  }
  return <AuthCard title="Forgot password?" description="Enter your account email to request a secure password reset link.">
    {error&&<AuthNotice error>{error}</AuthNotice>}
    {sent?<AuthNotice>If an account is registered with that email, a reset link will be sent. Check your inbox and spam folder. Open the link in the same browser where you requested it.</AuthNotice>:<form onSubmit={submit} className="space-y-4">
      <div className="space-y-1.5"><label htmlFor="email" className="text-sm font-semibold text-slate-700">Email address</label><input id="email" type="email" name="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={254} className={authInput}/></div>
      <button type="submit" disabled={busy} className={authButton}>{busy?'Requesting link…':'Send reset link'}</button>
    </form>}
    {sent&&<button type="button" onClick={()=>setSent(false)} className={authLink}>Use a different email</button>}
    <p className="text-sm"><Link href="/login" className={authLink}>Back to sign in</Link></p>
  </AuthCard>
}
