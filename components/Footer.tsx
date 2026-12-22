'use client'
import Link from 'next/link'
import {BookOpen} from 'lucide-react'
import {useSiteCms} from './cms/SiteCmsProvider'
import {brand,educationLinks} from '@/lib/data/brand'
export default function Footer(){
 const cms=useSiteCms()
 return <footer className="mt-auto border-t border-slate-200 bg-[#092b31] text-slate-200"><div className="mx-auto max-w-7xl px-4 py-9 sm:px-8"><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]"><div><Link href="/" className="inline-flex items-center gap-2 text-lg font-bold text-white"><BookOpen className="h-5 w-5 text-teal-300"/>{cms?.brandName||brand.name}</Link><p className="mt-3 max-w-sm text-sm leading-relaxed">{cms?.footerText||brand.footer}</p></div><div><h2 className="font-bold text-white">Explore</h2><ul className="mt-3 grid grid-cols-2 gap-2 text-sm">{educationLinks.map(l=><li key={l.href}><Link href={l.href} className="hover:underline">{l.label}</Link></li>)}</ul></div><div><h2 className="font-bold text-white">About this hub</h2><ul className="mt-3 grid gap-2 text-sm"><li><Link href="/about" className="hover:underline">Editorial standards & sources</Link></li><li><Link href="/learn#feedback" className="hover:underline">Send feedback</Link></li><li><Link href="/p/privacy" className="hover:underline">Privacy policy</Link></li><li><Link href="/p/terms" className="hover:underline">Terms</Link></li></ul></div></div><div className="mt-7 border-t border-white/15 pt-5 text-xs leading-relaxed text-slate-300">© {new Date().getFullYear()} {cms?.brandName||brand.name}. Independent educational resource, not affiliated with any exam provider or university.</div></div></footer>
}
