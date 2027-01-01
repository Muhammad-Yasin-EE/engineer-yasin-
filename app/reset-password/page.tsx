import type {Metadata} from 'next'
import Link from 'next/link'
import {cookies} from 'next/headers'
import {createClient} from '@/lib/supabase/server'
import {RECOVERY_COOKIE} from '@/lib/data/authFlow'
import {AuthCard,authLink} from '@/components/auth/AuthCard'
import ResetForm from './ResetForm'
export const dynamic='force-dynamic'
export const metadata:Metadata={title:'Reset password',robots:{index:false,follow:false}}
export default async function ResetPasswordPage(){
  const marker=(await cookies()).get(RECOVERY_COOKIE)?.value
  if(marker){
    const {data:{user},error}=await (await createClient()).auth.getUser()
    if(!error&&user?.id===marker)return <ResetForm/>
  }
  return <AuthCard title="Verification required" description="Verify your email reset code before choosing a new password.">
    <Link href="/forgot-password" className={authLink}>Request password reset</Link>
    <Link href="/login" className={'block '+authLink}>Back to sign in</Link>
  </AuthCard>
}
