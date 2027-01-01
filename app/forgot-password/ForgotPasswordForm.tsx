'use client'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {createClient} from '@/lib/supabase/client'
import {recoveryNotice,RECOVERY_PATH,normalizeEmail,otpError} from '@/lib/data/authFlow'
import {AuthCard,AuthNotice,authInput,authButton,authLink} from '@/components/auth/AuthCard'
import EmailCodeField,{ResendCode,useResendCooldown} from '@/components/auth/EmailCodeField'
import {verifyRecoveryCode} from '@/app/reset-password/actions'

export default function ForgotPasswordForm(){
  const router=useRouter()
  const [email,setEmail]=useState('')
  const [code,setCode]=useState('')
  const [busy,setBusy]=useState(false)
  const [sent,setSent]=useState(false)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const cooldown=useResendCooldown()
  useEffect(()=>{if(new URLSearchParams(window.location.search).has('error'))setError('This reset link could not be verified. Request a fresh code, or open a new link in the same browser.')},[])
  function validEmail(target:string){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target)&&target.length<=254}
  async function send(){
    if(busy||cooldown.remaining>0)return
    const target=normalizeEmail(email)
    if(!validEmail(target)){setError('Enter a valid email address.');return}
    setBusy(true);setError('');setNotice('')
    try{
      const callback=new URL('/auth/callback',window.location.origin)
      callback.searchParams.set('next',RECOVERY_PATH)
      const {error:authError}=await createClient().auth.resetPasswordForEmail(target,{redirectTo:callback.toString()})
      if(authError){const message=recoveryNotice(authError.code,authError.status);if(message){setError(message);if(authError.status===429)cooldown.start();return}}
      setEmail(target);setSent(true);setCode('');cooldown.start()
      setNotice('If an account is registered with this email, a reset email will be sent. Check your inbox and spam folder. If the email contains a link instead of a code, open it in this browser.')
    }catch{setError('Could not request a reset code right now. Please try again later.')}
    finally{setBusy(false)}
  }
  async function verify(e:React.FormEvent){
    e.preventDefault()
    if(busy)return
    const invalid=otpError(code)
    if(invalid){setError(invalid);return}
    if(!validEmail(normalizeEmail(email))){setError('Enter a valid email address.');return}
    setBusy(true);setError('');setNotice('')
    try{
      const result=await verifyRecoveryCode(normalizeEmail(email),code.trim())
      if(result.error){setError(result.error);return}
      setCode('');router.replace(RECOVERY_PATH);router.refresh()
    }catch{setError('Could not verify the code. Please try again.')}
    finally{setBusy(false)}
  }
  return <AuthCard title={sent?'Verify reset code':'Forgot password?'} description={sent?'Enter the code from your reset email to choose a new password.':'Enter your account email to receive a secure password reset code.'}>
    {error&&<AuthNotice error>{error}</AuthNotice>}
    {notice&&<AuthNotice>{notice}</AuthNotice>}
    {sent?<form onSubmit={verify} className="space-y-4">
      <div className="space-y-1.5"><label htmlFor="verify-email" className="text-sm font-semibold text-slate-700">Email address</label><input id="verify-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} className={authInput}/></div>
      <EmailCodeField value={code} onChange={setCode} disabled={busy}/>
      <button type="submit" disabled={busy} className={authButton}>{busy?'Verifying…':'Verify code'}</button>
      <div className="flex flex-wrap items-center justify-between gap-2"><ResendCode remaining={cooldown.remaining} busy={busy} onClick={send}/><button type="button" disabled={busy} onClick={()=>{setSent(false);setCode('');setError('');setNotice('');cooldown.reset()}} className={authLink+' min-h-11 text-sm'}>Use a different email</button></div>
    </form>:<form onSubmit={e=>{e.preventDefault();void send()}} className="space-y-4">
      <div className="space-y-1.5"><label htmlFor="email" className="text-sm font-semibold text-slate-700">Email address</label><input id="email" type="email" name="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={254} className={authInput}/></div>
      <button type="submit" disabled={busy||cooldown.remaining>0} className={authButton}>{busy?'Sending code…':'Send reset code'}</button>
      <button type="button" disabled={busy} className={authLink+' text-sm'} onClick={()=>{setSent(true);setError('');setNotice('')}}>Already have a reset code?</button>
    </form>}
    <p className="text-sm"><Link href="/login" className={authLink}>Back to sign in</Link></p>
  </AuthCard>
}
