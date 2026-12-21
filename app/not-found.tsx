import Link from 'next/link'
import {Compass} from 'lucide-react'

export default function NotFound(){
  return <main className="max-w-lg mx-auto py-20 px-5 text-center space-y-5">
    <Compass className="mx-auto text-[#B8212E]" size={48}/><h1 className="text-3xl font-bold text-[#0A192F]">Page not found</h1>
    <p className="text-slate-600">This resource may have moved. Choose the preparation hub or return home.</p>
    <div className="flex gap-3 justify-center flex-wrap"><Link href="/prep" className="px-5 py-3 rounded-xl bg-[#B8212E] text-white font-bold">Practice tests</Link><Link href="/" className="px-5 py-3 rounded-xl border font-bold">Home</Link></div>
  </main>
}
