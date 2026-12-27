'use client'
import {useState} from 'react'
import {useAnalyticsPreference} from './useAnalyticsPreference'
export default function AnalyticsPreference(){
 const {choice,privacySignal,setChoice}=useAnalyticsPreference()
 const [notice,setNotice]=useState('')
 return <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-xl font-bold">Analytics preferences</h2><p className="text-sm text-slate-600">Optional academic page-view counters help understand which learning areas are visited. They are disabled by default. Only an academic section name is sent; no account identifiers, search terms or personal study data are sent. Your choice applies to this browser.</p><label className="flex min-h-11 items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={choice} className="h-5 w-5" disabled={privacySignal} onChange={e=>setNotice(setChoice(e.target.checked)?'Preference saved.':'Could not save your preference. Analytics remains disabled if browser storage is unavailable.')}/>Allow optional academic analytics</label>{privacySignal&&<p className="text-sm text-slate-600">Your browser privacy signal overrides this preference and prevents tracking.</p>}{notice&&<p role="status" className="text-sm">{notice}</p>}</section>
}
