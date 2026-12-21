import type { ReactNode } from 'react'

export const authInput = 'min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#B8212E] focus:outline-none focus:ring-2 focus:ring-red-100'
export const authButton = 'min-h-12 w-full rounded-xl bg-[#B8212E] px-4 py-3 text-base font-bold text-white hover:bg-[#961A25] disabled:cursor-not-allowed disabled:opacity-50'
export const authLink = 'font-semibold text-[#B8212E] underline underline-offset-4'

export function AuthCard({title, description, children}:{title:string; description:string; children:ReactNode}) {
  return <section className="my-auto w-full px-4 py-8 sm:py-14">
    <div className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="space-y-2"><h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h1><p className="text-sm leading-relaxed text-slate-600">{description}</p></div>
      {children}
    </div>
  </section>
}

export function AuthNotice({error,children}:{error?:boolean;children:ReactNode}) {
  return <div role={error?'alert':'status'} className={'break-words rounded-xl border px-4 py-3 text-sm leading-relaxed '+(error?'border-rose-200 bg-rose-50 text-rose-800':'border-emerald-200 bg-emerald-50 text-emerald-800')}>{children}</div>
}
