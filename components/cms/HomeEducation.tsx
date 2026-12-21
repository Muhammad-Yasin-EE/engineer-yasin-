'use client'
import { useSiteCms } from './SiteCmsProvider'
import { Blocks } from './Blocks'
import Link from 'next/link'
export default function HomeEducation(){
  const settings=useSiteCms()
  if(!settings?.showEducationHome)return null
  return <section className="mx-auto mt-6 w-full max-w-6xl px-4"><div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"><h2 className="text-2xl font-bold" style={{color:settings.accent}}>{settings.homeTitle}</h2><p className="whitespace-pre-wrap text-slate-700">{settings.homeText}</p><Blocks blocks={settings.homeBlocks} accent={settings.accent}/><Link href="/learn" className="inline-flex font-bold underline" style={{color:settings.accent}}>Browse learning pages</Link></div></section>
}
