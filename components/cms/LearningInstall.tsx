'use client'
import {useEffect,useState} from 'react'
type InstallEvent=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>}
export default function LearningInstall(){
 const [prompt,setPrompt]=useState<InstallEvent|null>(null)
 const [info,setInfo]=useState(false)
 const [installed,setInstalled]=useState(false)
 useEffect(()=>{
  setInstalled(window.matchMedia('(display-mode: standalone)').matches)
  const handler=(e:Event)=>{e.preventDefault();setPrompt(e as InstallEvent)}
  const done=()=>{setInstalled(true);setPrompt(null)}
  window.addEventListener('beforeinstallprompt',handler);window.addEventListener('appinstalled',done)
  if('serviceWorker'in navigator)navigator.serviceWorker.register('/learning-sw.js',{scope:'/learn'}).catch(()=>{})
  return()=>{window.removeEventListener('beforeinstallprompt',handler);window.removeEventListener('appinstalled',done)}
 },[])
 if(installed)return null
 return <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
 <div className="flex-1 min-w-0"><p className="font-bold text-slate-900">Learning app</p><p className="text-sm text-slate-600">Add the learning hub to your home screen.</p></div>
 <button type="button" className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-bold text-white" onClick={async()=>{if(prompt){try{await prompt.prompt();await prompt.userChoice}finally{setPrompt(null)}}else setInfo(x=>!x)}}>{prompt?'Install app':'Installation help'}</button>
 {info&&<p className="basis-full text-sm text-slate-600">In a compatible browser, open its menu and choose Install app or Add to Home Screen. On iOS, use Safari’s Share menu and choose Add to Home Screen. Learning pages require internet.</p>}
 </div>
}
