'use client'
import {useState} from 'react'
import {Eye, EyeOff} from 'lucide-react'
import {authInput} from './AuthCard'
export default function PasswordField({id,label,autoComplete='new-password',minLength,value,onChange}:{id:string;label:string;autoComplete?:string;minLength?:number;value?:string;onChange?:(value:string)=>void}){
  const [visible,setVisible]=useState(false)
  return <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label>
    <div className="relative">
      <input id={id} name={id} type={visible?'text':'password'} required autoComplete={autoComplete} minLength={minLength} maxLength={autoComplete==='current-password'?undefined:128} value={value} onChange={onChange?e=>onChange(e.target.value):undefined} className={authInput+' pr-14'}/>
      <button type="button" aria-label={visible?'Hide '+label.toLowerCase():'Show '+label.toLowerCase()} aria-pressed={visible} onClick={()=>setVisible(v=>!v)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-slate-500 hover:text-slate-900">{visible?<EyeOff className="h-5 w-5"/>:<Eye className="h-5 w-5"/>}</button>
    </div>
  </div>
}
