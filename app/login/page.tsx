'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { safeReturnPath } from '@/lib/data/safeReturnPath'
import { createClient } from '@/lib/supabase/client'
import { AuthCard, AuthNotice, authInput, authButton, authLink } from '@/components/auth/AuthCard'
import PasswordField from '@/components/auth/PasswordField'

export default function LoginPage() {
  const router = useRouter()
  const [supabase] = useState(createClient)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [returnTo, setReturnTo] = useState('/account')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const target = safeReturnPath(params.get('return_to') || params.get('redirectTo'))
    setReturnTo(target)
    if (params.get('password_changed')) {
      setMessage({type:'success',text:'Password updated. Sign in with your new password.'})
      return
    }
    if (params.get('email_verified')) { setMessage({type:'success',text:'Email verified. Sign in with your password.'}); return }
    if (params.get('error')) setMessage({type: 'error', text: 'Could not complete authentication. Please try again.'})
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        router.replace(target)
        router.refresh()
      }
    }
    checkUser().catch(()=>{})
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        setMessage({ type: 'error', text: error.code==='email_not_confirmed'?'Please verify your email before signing in. Use Create an account, then Already have a verification code?':error.status===429?'Too many attempts. Please try again later.':'Could not sign in. Check your credentials and try again.' })
      } else {
        setMessage({ type: 'success', text: 'Logged in successfully! Redirecting...' })
        router.replace(returnTo)
        router.refresh()
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'An unexpected error occurred. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    setMessage(null)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(returnTo)}`,
        },
      })
      if (error) {
        setMessage({ type: 'error', text: 'Google sign-in is unavailable. Try email sign-in.' })
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Google Auth initiation failed.' })
    } finally {
      setLoading(false)
    }
  }

  return <AuthCard title="Sign in" description="Welcome back. Sign in to your account to continue.">
    {message&&<AuthNotice error={message.type==='error'}>{message.text}</AuthNotice>}
    <form onSubmit={handleLogin} className="space-y-4">
      <div className="space-y-1.5"><label htmlFor="email" className="block text-sm font-semibold text-slate-700">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} className={authInput}/></div>
      <PasswordField id="password" label="Password" autoComplete="current-password" value={password} onChange={setPassword}/>
      <div className="flex justify-end"><Link href="/forgot-password" className={authLink+' py-2 text-sm'}>Forgot password?</Link></div>
      <button type="submit" disabled={loading} className={authButton}>{loading?'Signing in…':'Sign in'}</button>
    </form>
    {process.env.NEXT_PUBLIC_ENABLE_GOOGLE_SIGN_IN === 'true' && <button type="button" disabled={loading} onClick={handleGoogleLogin} className="min-h-12 w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50">Continue with Google</button>}
    <p className="text-sm text-slate-600">New here? <Link className={authLink} href={`/signup?return_to=${encodeURIComponent(returnTo)}`}>Create an account</Link></p>
  </AuthCard>
}
