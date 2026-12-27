'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import {DESK_KEY,emptyDesk,readDesk,type DeskState} from '@/lib/cms/studyDesk'
const CHANGE='ey-local-desk-change'
export function downloadStudyData(desk:DeskState){
  const blob=new Blob([JSON.stringify(desk,null,2)],{type:'application/json;charset=utf-8'})
  const url=URL.createObjectURL(blob); const a=document.createElement('a')
  a.href=url;a.download='engineer-yasin-my-study-data.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export function useLocalDesk(){
  const [desk,setDesk]=useState<DeskState>(emptyDesk);const [loaded,setLoaded]=useState(false);const [storageError,setStorageError]=useState(false)
  const current=useRef(desk)
  function set(value:DeskState){current.current=value;setDesk(value)}
  useEffect(()=>{
    const sync=()=>{try{set(readDesk(localStorage.getItem(DESK_KEY)));setStorageError(false)}catch{setStorageError(true)}}
    const onStorage=(e:StorageEvent)=>{if(e.key===DESK_KEY||e.key===null)sync()}
    sync();setLoaded(true)
    window.addEventListener('storage',onStorage);window.addEventListener(CHANGE,sync)
    return()=>{window.removeEventListener('storage',onStorage);window.removeEventListener(CHANGE,sync)}
  },[])
  const update=useCallback((change:(value:DeskState)=>DeskState)=>{
    let base=current.current
    try {base=readDesk(localStorage.getItem(DESK_KEY))}catch{}
    const next=readDesk(JSON.stringify(change(base)));set(next)
    try{localStorage.setItem(DESK_KEY,JSON.stringify(next));setStorageError(false);window.dispatchEvent(new Event(CHANGE))}catch{setStorageError(true)}
  },[])
  const replace=useCallback((value:DeskState)=>{
    try{const next=readDesk(JSON.stringify(value));localStorage.setItem(DESK_KEY,JSON.stringify(next));set(next);setStorageError(false);window.dispatchEvent(new Event(CHANGE));return true}catch{setStorageError(true);return false}
  },[])
  const clear=useCallback(()=>{
    try{localStorage.removeItem(DESK_KEY);set(emptyDesk());setStorageError(false);window.dispatchEvent(new Event(CHANGE));return true}catch{setStorageError(true);return false}
  },[])
  return {desk,loaded,storageError,update,replace,clear}
}
