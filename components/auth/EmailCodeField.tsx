'use client'
import {useEffect,useState} from 'react'
import {authInput,authLink} from './AuthCard'
import {OTP_RESEND_SECONDS} from '@/lib/data/authFlow'

export function useResendCooldown(){
  const [remaining,setRemaining]=useState(0)
  useEffect(()=>{
    if(remaining<=0)return
    const timer=window.setTimeout(()=>setRemaining(value=>Math.max(0,value-1)),1000)
    return ()=>window.clearTimeout(timer)
  },[remaining])
  return {remaining,start:()=>setRemaining(OTP_RESEND_SECONDS),reset:()=>setRemaining(0)}
}

export default function EmailCodeField({value,onChange,disabled=false}:{value:string;onChange:(value:string)=>void;disabled?:boolean}){
  return <div className="space-y-1.5">
    <label htmlFor="email-code" className="block text-sm font-semibold text-slate-700">Email verification code</label>
    <input id="email-code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" minLength={6} maxLength={10} required value={value} disabled={disabled} onChange={e=>onChange(e.target.value.replace(/\D/g,'').slice(0,10))} className={authInput+' text-center tracking-[0.3em] text-xl font-semibold'} placeholder="000000"/>
  </div>
}
export function ResendCode({remaining,busy,onClick}:{remaining:number;busy:boolean;onClick:()=>void}){
  return <button type="button" disabled={busy||remaining>0} onClick={onClick} className={authLink+' min-h-11 text-sm disabled:cursor-not-allowed disabled:opacity-50'}>{remaining>0?'Resend code in '+remaining+'s':'Resend code'}</button>
}
