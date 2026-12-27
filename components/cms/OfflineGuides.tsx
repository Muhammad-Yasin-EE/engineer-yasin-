'use client'
import {starterGuides} from '@/lib/data/basicGuides'
export default function OfflineGuides(){
 function download(){
  const text=['Engineer Yasin — general academic study guides','Saved on '+new Date().toLocaleDateString(),...starterGuides.flatMap(g=>['',g.title,g.description,...g.blocks.map(b=>b.text)])].join('\n\n')
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const link=document.createElement('a');link.href=url;link.download='academic-study-guides.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 return <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><div className="min-w-0"><h2 className="text-lg font-bold">Study offline</h2><p className="mt-1 text-sm text-slate-600">Download three original academic guides as a text file to read without internet. The download contains no account or personal study data.</p></div><button type="button" onClick={download} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold focus-visible:ring-2 focus-visible:ring-blue-600">Download academic guides</button></section>
}
