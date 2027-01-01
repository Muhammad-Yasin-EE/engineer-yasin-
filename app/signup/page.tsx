'use client'

import {useState,useEffect} from 'react'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {safeReturnPath} from '@/lib/data/safeReturnPath'
import {createClient} from '@/lib/supabase/client'
import {AuthCard,AuthNotice,authInput,authButton,authLink} from '@/components/auth/AuthCard'
import PasswordField from '@/components/auth/PasswordField'
import EmailCodeField,{ResendCode,useResendCooldown} from '@/components/auth/EmailCodeField'
import {MIN_NEW_PASSWORD_LENGTH,passwordError,normalizeEmail,otpError,otpNotice} from '@/lib/data/authFlow'

export default function SignupPage(){
  const router=useRouter()
  const [supabase]=useState(createClient)
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [confirmation,setConfirmation]=useState('')
  const [returnTo,setReturnTo]=useState('/account')
  const [verify,setVerify]=useState(false)
  const [lockedEmail,setLockedEmail]=useState(false)
  const [code,setCode]=useState('')
  const [busy,setBusy]=useState(false)
  const [message,setMessage]=useState<{type:'error'|'success',text:string}|null>(null)
  const cooldown=useResendCooldown()
  useEffect(()=>{
    const params=new URLSearchParams(window.location.search)
    setReturnTo(safeReturnPath(params.get('return_to')))
    if(params.get('verify')==='1')setVerify(true)
  },[])
  const callback=()=>`${window.location.origin}/auth/callback?next=${encodeURIComponent(returnTo)}`
  const error=(text:string)=>setMessage({type:'error',text})
  const success=(text:string)=>setMessage({type:'success',text})
  const validEmail=(value:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&value.length<=254

  async function signup(e:React.FormEvent){
    e.preventDefault()
    if(busy)return
    const invalid=passwordError(password,confirmation)
    if(invalid||!name.trim()){error(invalid||'Enter your name.');return}
    const target=normalizeEmail(email)
    if(!validEmail(target)){error('Enter a valid email address.');return}
    setBusy(true);setMessage(null)
    try{
      const {data,error:authError}=await supabase.auth.signUp({email:target,password,options:{emailRedirectTo:callback(),data:{name:name.trim()}}})
      if(authError){error(authError.status===429?'Too many attempts. Please try again later.':authError.code==='weak_password'?'Choose a stronger password.':'Could not create the account. Check your details or try signing in.');return}
      setPassword('');setConfirmation('')
      if(data.session){router.replace(returnTo);router.refresh();return}
      setEmail(target);setCode('');setLockedEmail(true);setVerify(true);cooldown.start()
      success('Check your inbox and spam folder for your verification code. If your email contains a confirmation link instead, open it in this browser.')
    }catch{error('Registration failed. Please check your details and try again.')}
    finally{setBusy(false)}
  }
  async function verifyCode(e:React.FormEvent){
    e.preventDefault()
    if(busy)return
    const target=normalizeEmail(email),invalid=otpError(code)
    if(!validEmail(target)||invalid){error(invalid||'Enter a valid email address.');return}
    setBusy(true);setMessage(null)
    try{
      const {data,error:authError}=await supabase.auth.verifyOtp({email:target,token:code.trim(),type:'email'})
      if(authError||!data.session||!data.user){error(otpNotice(authError?.code,authError?.status));return}
      setCode('')
      // Verification creates a session; sign out locally so subsequent sign-in uses the chosen password.
      const {error:signoutError}=await supabase.auth.signOut({scope:'local'})
      if(signoutError){router.replace(returnTo);router.refresh();return}
      router.replace('/login?email_verified=1&return_to='+encodeURIComponent(returnTo));router.refresh()
    }catch{error('Could not verify the code. Please try again.')}
    finally{setBusy(false)}
  }
  async function resend(){
    if(busy||cooldown.remaining>0)return
    const target=normalizeEmail(email)
    if(!validEmail(target)){error('Enter a valid email address.');return}
    setBusy(true);setMessage(null)
    try{
      const {error:authError}=await supabase.auth.resend({type:'signup',email:target,options:{emailRedirectTo:callback()}})
      if(authError&&authError.status===429){error(otpNotice(authError.code,authError.status));cooldown.start();return}
      if(authError&&authError.code!=='user_not_found'&&authError.code!=='email_already_confirmed'){error('Could not request another code. Please try again later.');return}
      setCode('');cooldown.start();success('If an email confirmation is pending, another verification email will be sent. Check your inbox and spam folder.')
    }catch{error('Could not request another code. Please try again later.')}
    finally{setBusy(false)}
  }

  return <AuthCard title={verify?'Verify your email':'Create an account'} description={verify?'Enter the one-time code sent to your email to finish creating your account.':'Enter your details and choose a password. We will verify your email before you sign in.'}>
    {message&&<AuthNotice error={message.type==='error'}>{message.text}</AuthNotice>}
    {verify?<form className="space-y-4" onSubmit={verifyCode}>
      <div className="space-y-1.5"><label htmlFor="verify-email" className="block text-sm font-semibold text-slate-700">Email address</label><input id="verify-email" type="email" autoComplete="email" required maxLength={254} readOnly={lockedEmail} value={email} onChange={e=>setEmail(e.target.value)} className={authInput}/></div>
      <EmailCodeField value={code} onChange={setCode} disabled={busy}/>
      <button type="submit" disabled={busy} className={authButton}>{busy?'Verifying…':'Verify email'}</button>
      <div className="flex flex-wrap items-center justify-between gap-2"><ResendCode remaining={cooldown.remaining} busy={busy} onClick={resend}/><button type="button" disabled={busy} className={authLink+' min-h-11 text-sm'} onClick={()=>{setVerify(false);setLockedEmail(false);setCode('');setMessage(null);cooldown.reset()}}>Change email</button></div>
    </form>:<form className="space-y-4" onSubmit={signup}>
      <div className="space-y-1.5"><label htmlFor="name" className="block text-sm font-semibold text-slate-700">Name</label><input id="name" name="name" autoComplete="name" required maxLength={100} value={name} onChange={e=>setName(e.target.value)} className={authInput}/></div>
      <div className="space-y-1.5"><label htmlFor="email" className="block text-sm font-semibold text-slate-700">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} className={authInput}/></div>
      <PasswordField id="password" label="Password (at least 8 characters)" minLength={MIN_NEW_PASSWORD_LENGTH} value={password} onChange={setPassword}/>
      <PasswordField id="confirmation" label="Confirm password" minLength={MIN_NEW_PASSWORD_LENGTH} value={confirmation} onChange={setConfirmation}/>
      <button type="submit" disabled={busy} className={authButton}>{busy?'Sending verification…':'Create account'}</button>
      <button type="button" disabled={busy} className={authLink+' text-sm'} onClick={()=>{setVerify(true);setCode('');setMessage(null);setPassword('');setConfirmation('')}}>Already have a verification code?</button>
    </form>}
    <p className="text-sm text-slate-600">Already registered? <Link href={`/login?return_to=${encodeURIComponent(returnTo)}`} className={authLink}>Sign in</Link></p>
  </AuthCard>
}
