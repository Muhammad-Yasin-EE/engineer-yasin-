'use client'
import Link from 'next/link'
import {AlertTriangle} from 'lucide-react'

export default function ErrorPage({reset}:{error:Error;reset:()=>void}){
  return <main role="alert" className="max-w-lg mx-auto py-20 px-5 text-center space-y-5">
    <AlertTriangle size={48} className="text-amber-600 mx-auto"/><h1 className="text-3xl font-bold text-[#0A192F]">Unable to load this page</h1><p className="text-slate-600">Please try again. If the problem persists, return to the preparation hub or contact support.</p>
    <div className="flex flex-wrap gap-3 justify-center"><button onClick={reset} className="px-5 py-3 rounded-xl bg-[#B8212E] text-white font-bold">Try again</button><Link href="/" className="px-5 py-3 rounded-xl border font-bold">Home</Link></div>
  </main>
}
