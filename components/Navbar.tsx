'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, Shield, ChevronDown, LogOut, UserRound, ShoppingCart } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useSiteCms } from './cms/SiteCmsProvider'
import { useCart } from '@/lib/context/CartContext'
import { brand, primaryLinks, toolLinks } from '@/lib/data/brand'

export default function Navbar() {
  const cms = useSiteCms()
  const pathname = usePathname()
  const router = useRouter()
  const { cart } = useCart()
  const [supabase] = useState(() => createClient())
  const [signed, setSigned] = useState(false)
  const [admin, setAdmin] = useState(false)
  const [open, setOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const toolsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let alive = true
    let generation = 0
    async function update(userId: string | undefined) {
      const run = ++generation
      if (!alive) return
      setSigned(!!userId)
      setAdmin(false)
      if (userId) {
        const { data } = await supabase
          .from('profiles')
          .select('is_admin')
          .eq('id', userId)
          .maybeSingle()
        if (alive && run === generation) setAdmin(data?.is_admin === true)
      }
    }
    supabase.auth.getSession().then(({ data }) => update(data.session?.user.id))
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setTimeout(() => update(s?.user.id), 0)
    })
    return () => {
      alive = false
      subscription.unsubscribe()
    }
  }, [supabase])

  useEffect(() => {
    setOpen(false)
    setToolsOpen(false)
  }, [pathname])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  async function signOut() {
    setBusy(true)
    try {
      await supabase.auth.signOut()
      router.replace('/')
      router.refresh()
    } finally {
      setBusy(false)
    }
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  const isToolActive = toolLinks.some((t) => pathname === t.href || pathname.startsWith(t.href.split('/')[1] ? `/${t.href.split('/')[1]}` : t.href))

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 min-w-0 items-center justify-between gap-3">
          {/* Brand */}
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 group">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 shadow-sm">
              {cms?.logo && cms.logo !== '/logo.jpg' ? (
                <img src={cms.logo} alt="" width={36} height={36} className="h-full w-full object-cover" />
              ) : (
                <Shield className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm sm:text-base font-black leading-tight text-[#0A192F] group-hover:text-[#B8212E] transition-colors">
                {cms?.brandName || brand.name}
              </p>
              <p className="truncate text-[10px] font-semibold text-slate-500 leading-tight">
                {cms?.tagline || 'Armed Forces Prep'}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {primaryLinks.slice(0, 6).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(l.href)
                    ? 'bg-[#0A192F]/5 text-[#B8212E] font-bold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A192F]'
                }`}
              >
                {l.label}
              </Link>
            ))}

            {/* Tools Dropdown */}
            <div className="relative" ref={toolsRef}>
              <button
                type="button"
                aria-expanded={toolsOpen}
                onClick={() => setToolsOpen((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isToolActive
                    ? 'bg-[#0A192F]/5 text-[#B8212E] font-bold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A192F]'
                }`}
              >
                Tools
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
              </button>
              {toolsOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50">
                  {toolLinks.map((t) => (
                    <Link
                      key={t.href}
                      href={t.href}
                      onClick={() => setToolsOpen(false)}
                      className="block rounded-xl px-3 py-2.5 hover:bg-slate-50 transition-colors"
                    >
                      <p className="text-sm font-bold text-[#0A192F]">{t.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{t.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {primaryLinks.slice(6).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(l.href)
                    ? 'bg-[#0A192F]/5 text-[#B8212E] font-bold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A192F]'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {cart.length > 0 && (
              <Link
                href="/cart"
                aria-label="Mock test cart"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:border-[#B8212E] hover:text-[#B8212E]"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8212E] px-1 text-[10px] font-black text-white">
                  {cart.length}
                </span>
              </Link>
            )}

            {admin && (
              <Link
                href="/admin"
                className="hidden sm:inline-flex rounded-lg border border-[#0A192F]/20 bg-[#0A192F]/5 px-3 py-1.5 text-xs font-bold text-[#0A192F] hover:bg-[#0A192F] hover:text-[#D4AF37] transition-colors"
              >
                Admin
              </Link>
            )}

            {signed ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-bold text-[#0A192F] hover:bg-slate-100"
                  aria-label="Candidate dashboard"
                >
                  <UserRound className="h-4 w-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>
                <button
                  type="button"
                  disabled={busy}
                  onClick={signOut}
                  className="hidden sm:inline-flex rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#B8212E]"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg bg-[#B8212E] px-4 text-sm font-bold text-white shadow-sm hover:bg-[#961A25] transition-colors"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-slate-200 py-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="grid gap-1 sm:grid-cols-2">
              {primaryLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`rounded-xl px-3.5 py-3 text-sm font-semibold ${
                    isActive(l.href)
                      ? 'bg-[#0A192F] text-[#D4AF37]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="px-3.5 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Candidate Tools
              </p>
              <div className="grid gap-1 sm:grid-cols-2">
                {toolLinks.map((t) => (
                  <Link
                    key={t.href}
                    href={t.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>

            {(admin || signed) && (
              <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3 px-2">
                {admin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-[#0A192F] px-4 py-2.5 text-xs font-bold text-[#D4AF37]"
                  >
                    Admin Panel
                  </Link>
                )}
                {signed && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={signOut}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign out
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
