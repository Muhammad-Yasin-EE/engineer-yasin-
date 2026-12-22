'use client'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {usePathname,useRouter} from 'next/navigation'
import {Menu,X,Search,LogOut,UserRound,BookOpen} from 'lucide-react'
import {createClient} from '@/lib/supabase/client'
import {useSiteCms} from './cms/SiteCmsProvider'
import {brand,educationLinks} from '@/lib/data/brand'
export default function Navbar(){
 const cms=useSiteCms(),pathname=usePathname(),router=useRouter()
 const [supabase]=useState(()=>createClient()),[signed,setSigned]=useState(false),[admin,setAdmin]=useState(false),[open,setOpen]=useState(false),[busy,setBusy]=useState(false)
 useEffect(()=>{let alive=true;let generation=0
  async function update(userId:string|undefined){const run=++generation;if(!alive)return;setSigned(!!userId);setAdmin(false);if(userId){const {data}=await supabase.from('profiles').select('is_admin').eq('id',userId).maybeSingle();if(alive&&run===generation)setAdmin(data?.is_admin===true)}}
  supabase.auth.getSession().then(({data})=>update(data.session?.user.id))
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>{setTimeout(()=>update(s?.user.id),0)})
  return()=>{alive=false;subscription.unsubscribe()}
 },[supabase])
 useEffect(()=>setOpen(false),[pathname])
 async function signOut(){setBusy(true);try{await supabase.auth.signOut();router.replace('/');router.refresh()}finally{setBusy(false)}}
 const links=educationLinks.map(l=>({...l,label:l.href==='/learn'?(cms?.learnLabel||l.label):l.href==='/study-practice'?(cms?.practiceLabel||l.label):l.href==='/scholarships'?(cms?.scholarshipLabel||l.label):l.href==='/ebooks'?(cms?.libraryLabel||l.label):l.label}))
 const active=(href:string)=>pathname===href||pathname.startsWith(href+'/')
 return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-4 sm:px-8">
   <div className="flex min-h-[65px] min-w-0 items-center justify-between gap-3 py-2">
    <Link href="/" className="flex min-w-0 shrink items-center gap-2.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-teal-800 text-white">{cms?.logo?<img src={cms.logo} alt="" width={40} height={40} className="h-full w-full object-cover"/>:<BookOpen className="h-6 w-6"/>}</div><div className="min-w-0"><p className="truncate text-base font-black leading-tight text-slate-900 sm:text-lg">{cms?.brandName||brand.name}</p><p className="truncate text-[10px] font-medium text-slate-500 sm:text-xs">{cms?.tagline||brand.tagline}</p></div></Link>
    <form action="/learn" className="hidden w-full max-w-xs min-w-0 gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 md:flex"><input name="q" aria-label="Search academic resources" className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search learning resources"/><button aria-label="Search" className="rounded-lg p-1.5 text-slate-600"><Search size={18}/></button></form>
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">{admin&&<Link href="/admin/cms" className="hidden rounded-lg px-3 py-2 text-sm font-bold text-teal-800 sm:block">Admin</Link>}{signed?<><Link href="/account" className="inline-flex min-h-10 items-center gap-1 rounded-lg p-2 text-sm font-bold text-slate-700" aria-label="My account"><UserRound size={19}/><span className="hidden lg:inline">Account</span></Link><button className="hidden rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 sm:block" disabled={busy} onClick={signOut}>Sign out</button></>:<Link href="/login" className="rounded-lg bg-teal-800 px-3 py-2 text-sm font-bold text-white">Sign in</Link>}<button type="button" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(v=>!v)} className="rounded-lg border border-slate-200 p-2 lg:hidden">{open?<X size={21}/>:<Menu size={21}/>}</button></div>
   </div>
   <nav aria-label="Main navigation" className="hidden flex-wrap gap-1 border-t border-slate-100 py-1 lg:flex">{links.map(l=><Link key={l.href} href={l.href} aria-current={active(l.href)?'page':undefined} className={'rounded-lg px-3 py-2 text-sm font-semibold '+(active(l.href)?'bg-teal-50 text-teal-900':'text-slate-600 hover:bg-slate-100')}>{l.label}</Link>)}</nav>
   {open&&<div className="max-h-[65vh] overflow-y-auto border-t border-slate-200 py-3 lg:hidden"><form action="/learn" className="mb-2 flex rounded-lg border px-3 py-2 md:hidden"><input name="q" aria-label="Search academic resources" className="min-w-0 flex-1 text-sm" placeholder="Search learning resources"/><button aria-label="Search"><Search size={18}/></button></form><nav aria-label="Mobile navigation" className="grid gap-1 sm:grid-cols-2">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} aria-current={active(l.href)?'page':undefined} className={'rounded-lg p-3 text-sm font-semibold '+(active(l.href)?'bg-teal-50 text-teal-900':'text-slate-700 hover:bg-slate-100')}>{l.label}</Link>)}{admin&&<Link href="/admin/cms" onClick={()=>setOpen(false)} className="p-3 text-sm font-bold text-teal-800">Admin CMS</Link>}{signed&&<button disabled={busy} onClick={signOut} className="flex gap-2 p-3 text-left text-sm font-semibold"><LogOut size={16}/>Sign out</button>}</nav></div>}
 </div></header>
}
