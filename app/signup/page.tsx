'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { safeReturnPath } from '@/lib/data/safeReturnPath'
import { createClient } from '@/lib/supabase/client'
import { AuthCard, AuthNotice, authInput, authButton, authLink } from '@/components/auth/AuthCard'
import PasswordField from '@/components/auth/PasswordField'
import {MIN_NEW_PASSWORD_LENGTH,passwordError} from '@/lib/data/authFlow'

export default function SignupPage() {
  const router = useRouter()
  const [supabase] = useState(createClient)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation,setConfirmation]=useState('')
  const [returnTo, setReturnTo] = useState('/account')
  useEffect(() => {
    setReturnTo(safeReturnPath(new URLSearchParams(window.location.search).get('return_to')))
  }, [])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    const invalid=passwordError(password,confirmation)
    if(invalid||!name.trim()){setMessage({type:'error',text:invalid||'Enter your name.'});return}
    setLoading(true)
    setMessage(null)

    try {
      const { data, error } = await supabase.auth.signUp({
        email:email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(returnTo)}`,
          data: {
            name: name.trim(),
          },
        },
      })

      if (error) {
        setMessage({ type: 'error', text: error.status===429?'Too many attempts. Please try again later.':error.code==='weak_password'?'Choose a stronger password.':'Could not create the account. Check your details or try signing in.' })
      } else if (data.session) {
        router.replace(returnTo)
        router.refresh()
      } else {
        setMessage({
          type: 'success',
          text: 'Check your inbox and spam folder for the verification email. Open the confirmation link in the same browser. If you already have an account, sign in or request a password reset.'
        })
        setName('')
        setEmail('')
        setPassword('')
        setConfirmation('')
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Registration failed. Please check details and try again.' })
    } finally {
      setLoading(false)
    }
  }

  return <AuthCard title="Create an account" description="Enter your details to create your account.">
    {message&&<AuthNotice error={message.type==='error'}>{message.text}</AuthNotice>}
    <form className="space-y-4" onSubmit={handleSignup}>
      <div className="space-y-1.5"><label htmlFor="name" className="block text-sm font-semibold text-slate-700">Name</label><input id="name" name="name" autoComplete="name" required maxLength={100} value={name} onChange={e=>setName(e.target.value)} className={authInput}/></div>
      <div className="space-y-1.5"><label htmlFor="email" className="block text-sm font-semibold text-slate-700">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} className={authInput}/></div>
      <PasswordField id="password" label="Password (at least 8 characters)" minLength={MIN_NEW_PASSWORD_LENGTH} value={password} onChange={setPassword}/>
      <PasswordField id="confirmation" label="Confirm password" minLength={MIN_NEW_PASSWORD_LENGTH} value={confirmation} onChange={setConfirmation}/>
      <button type="submit" disabled={loading} className={authButton}>{loading?'Creating account…':'Create account'}</button>
    </form>
    <p className="text-sm text-slate-600">Already registered? <Link href={`/login?return_to=${encodeURIComponent(returnTo)}`} className={authLink}>Sign in</Link></p>
  </AuthCard>
}
