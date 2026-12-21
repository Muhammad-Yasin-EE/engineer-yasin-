'use server'

import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import {createClient} from '@/lib/supabase/server'
import {RECOVERY_COOKIE,passwordError} from '@/lib/data/authFlow'

export async function changePassword(_previous:{error:string},form:FormData):Promise<{error:string}>{
  const password=form.get('password')
  const confirmation=form.get('confirmation')
  if(typeof password!=='string'||typeof confirmation!=='string'||password.length>128)return {error:'Enter a valid new password.'}
  const invalid=passwordError(password,confirmation)
  if(invalid)return {error:invalid}
  const jar=await cookies()
  const marker=jar.get(RECOVERY_COOKIE)?.value
  if(!marker)return {error:'Your recovery session expired. Request another reset link.'}
  const supabase=await createClient()
  const {data:{user},error:authError}=await supabase.auth.getUser()
  if(authError||!user||marker!==user.id)return {error:'Your recovery session expired. Request another reset link.'}
  const {error}=await supabase.auth.updateUser({password})
  if(error)return {error:error.code==='weak_password'?'Choose a stronger password.':error.code==='same_password'?'Choose a password different from your previous one.':'Could not update the password. Request a fresh link or try again.'}
  jar.delete(RECOVERY_COOKIE)
  const {error:signOutError}=await supabase.auth.signOut({scope:'local'})
  redirect(signOutError?'/login?password_changed=1&signout_failed=1':'/login?password_changed=1')
}
