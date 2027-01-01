'use server'

import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import {createClient} from '@/lib/supabase/server'
import {RECOVERY_COOKIE,passwordError,normalizeEmail,otpError,otpNotice} from '@/lib/data/authFlow'

export async function changePassword(_previous:{error:string},form:FormData):Promise<{error:string}>{
  const password=form.get('password')
  const confirmation=form.get('confirmation')
  if(typeof password!=='string'||typeof confirmation!=='string'||password.length>128)return {error:'Enter a valid new password.'}
  const invalid=passwordError(password,confirmation)
  if(invalid)return {error:invalid}
  const jar=await cookies()
  const marker=jar.get(RECOVERY_COOKIE)?.value
  if(!marker)return {error:'Your recovery session expired. Request another reset code.'}
  const supabase=await createClient()
  const {data:{user},error:authError}=await supabase.auth.getUser()
  if(authError||!user||marker!==user.id)return {error:'Your recovery session expired. Request another reset code.'}
  const {error}=await supabase.auth.updateUser({password})
  if(error)return {error:error.code==='weak_password'?'Choose a stronger password.':error.code==='same_password'?'Choose a password different from your previous one.':'Could not update the password. Request a fresh code or try again.'}
  jar.delete(RECOVERY_COOKIE)
  const {error:signOutError}=await supabase.auth.signOut({scope:'local'})
  redirect(signOutError?'/login?password_changed=1&signout_failed=1':'/login?password_changed=1')
}

export async function verifyRecoveryCode(email:string,token:string):Promise<{error:string}>{
  if(typeof email!=='string'||typeof token!=='string')return {error:'Enter a valid email and verification code.'}
  const target=normalizeEmail(email)
  if(target.length>254||!/^\S+@\S+\.\S+$/.test(target)||otpError(token))return {error:'Enter a valid email and verification code.'}
  try{
    const supabase=await createClient()
    // Only a recovery OTP accepted by Supabase can establish the short-lived recovery marker.
    const {data,error}=await supabase.auth.verifyOtp({email:target,token:token.trim(),type:'recovery'})
    if(error||!data.user||!data.session)return {error:otpNotice(error?.code,error?.status)}
    const jar=await cookies()
    jar.set(RECOVERY_COOKIE,data.user.id,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:15*60})
    return {error:''}
  }catch{return {error:'Could not verify the code. Please try again.'}}
}
