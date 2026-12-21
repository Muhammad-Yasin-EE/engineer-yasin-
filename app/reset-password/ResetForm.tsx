'use client'
import {useActionState} from 'react'
import Link from 'next/link'
import {changePassword} from './actions'
import {AuthCard,AuthNotice,authButton,authLink} from '@/components/auth/AuthCard'
import PasswordField from '@/components/auth/PasswordField'
import {MIN_NEW_PASSWORD_LENGTH} from '@/lib/data/authFlow'
export default function ResetForm(){
  const [state,action,pending]=useActionState(changePassword,{error:''})
  return <AuthCard title="Choose a new password" description="Use at least 8 characters. A unique password or passphrase is recommended.">
    {state.error&&<AuthNotice error>{state.error}</AuthNotice>}
    <form action={action} className="space-y-4">
      <PasswordField id="password" label="New password" minLength={MIN_NEW_PASSWORD_LENGTH}/>
      <PasswordField id="confirmation" label="Confirm new password" minLength={MIN_NEW_PASSWORD_LENGTH}/>
      <button type="submit" disabled={pending} className={authButton}>{pending?'Updating password…':'Update password'}</button>
    </form>
    <Link href="/forgot-password" className={authLink}>Request a new link</Link>
  </AuthCard>
}
