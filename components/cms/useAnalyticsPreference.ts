'use client'
import {useSyncExternalStore} from 'react'
import {ANALYTICS_KEY,ANALYTICS_CHANGE,analyticsAllowed} from '@/lib/cms/privacyPreference'
function subscribe(change:()=>void){
 const storage=(event:StorageEvent)=>{if(event.key===null||event.key===ANALYTICS_KEY)change()}
 window.addEventListener('storage',storage)
 window.addEventListener(ANALYTICS_CHANGE,change)
 return ()=>{window.removeEventListener('storage',storage);window.removeEventListener(ANALYTICS_CHANGE,change)}
}
function getPreference(){try{return localStorage.getItem(ANALYTICS_KEY)==='allow'}catch{return false}}
function getPrivacySignal(){try{const n=navigator as Navigator&{globalPrivacyControl?:boolean};return n.doNotTrack==='1'||n.globalPrivacyControl===true}catch{return true}}
function getAllowed(){try{const n=navigator as Navigator&{globalPrivacyControl?:boolean};return analyticsAllowed(localStorage.getItem(ANALYTICS_KEY),n.doNotTrack,n.globalPrivacyControl)}catch{return false}}
const deny=()=>false
export function useAnalyticsPreference(){
 const choice=useSyncExternalStore(subscribe,getPreference,deny)
 const privacySignal=useSyncExternalStore(subscribe,getPrivacySignal,deny)
 const allowed=useSyncExternalStore(subscribe,getAllowed,deny)
 function setChoice(value:boolean){
  try{localStorage.setItem(ANALYTICS_KEY,value?'allow':'deny');window.dispatchEvent(new Event(ANALYTICS_CHANGE));return true}catch{return false}
 }
 return {choice,privacySignal,allowed,setChoice}
}
