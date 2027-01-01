'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Save,
  Eye,
  Globe,
  Layout,
  History,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Image as ImageIcon,
  Upload,
  Palette,
  Mail,
} from 'lucide-react'
import {
  defaultDocument,
  type CmsDocument,
  type CmsSettings,
  type Block,
  safeUrl,
} from '@/lib/cms/model'
import { PageCanvas } from './Blocks'
import { Overview, SeoTools, MediaTools, BackupTools, EmailTools } from './CmsTools'

const inputClass =
  'w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#B8212E] focus:ring-2 focus:ring-rose-100'
const secondary =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40'
const primary =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A192F] px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-40'
const panel = 'min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4'
const uid = () => crypto.randomUUID()

function Field({
  label,
  value,
  change,
  area = false,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string
  change: (v: string) => void
  area?: boolean
  type?: string
  placeholder?: string
}) {
  return (
    <label className="block min-w-0 space-y-1 text-sm font-medium text-slate-700">
      {label}
      {area ? (
        <textarea
          rows={3}
          className={inputClass}
          value={value}
          onChange={(e) => change(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          className={inputClass}
          type={type}
          value={value}
          onChange={(e) => change(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </label>
  )
}

function Toggle({
  label,
  checked,
  change,
}: {
  label: string
  checked: boolean
  change: (v: boolean) => void
}) {
  return (
    <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => change(e.target.checked)}
        className="h-4 w-4 accent-[#0A192F]"
      />
      {label}
    </label>
  )
}

function ImageField({
  label,
  value,
  change,
}: {
  label: string
  value: string
  change: (v: string) => void
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function upload(file: File) {
    if (file.size > 4 * 1024 * 1024) {
      setError('Maximum image size is 4 MB.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)
      const response = await fetch('/api/admin/media', { method: 'POST', body: form })
      const data = await response.json()
      if (!response.ok || !data.url) throw new Error(data.error || 'Upload failed')
      change(data.url)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="space-y-2">
      <Field label={label} value={value} change={change} />
      <div className="flex flex-wrap items-center gap-3">
        {safeUrl(value) && (
          <img src={value} alt="Preview" className="h-14 w-20 rounded-lg border object-contain" />
        )}
        <label className={secondary + ' cursor-pointer'}>
          <Upload className="h-4 w-4" />
          {busy ? 'Uploading…' : 'Upload image'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) upload(f)
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {error && <p className="text-sm text-rose-700">{error}</p>}
    </div>
  )
}

function BlockEditor({ blocks, change }: { blocks: Block[]; change: (v: Block[]) => void }) {
  const update = (i: number, patch: Partial<Block>) =>
    change(blocks.map((b, j) => (j === i ? { ...b, ...patch } : b)))
  const move = (i: number, j: number) => {
    if (j < 0 || j >= blocks.length || i === j) return
    const next = [...blocks]
    const [item] = next.splice(i, 1)
    next.splice(j, 0, item)
    change(next)
  }
  return (
    <div className="space-y-3">
      {blocks.map((b, i) => (
        <div key={b.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{b.kind}</span>
            <div className="flex gap-1">
              <button type="button" disabled={i === 0} onClick={() => move(i, i - 1)} className={secondary}>
                <ArrowUp className="h-4 w-4" />
              </button>
              <button type="button" disabled={i === blocks.length - 1} onClick={() => move(i, i + 1)} className={secondary}>
                <ArrowDown className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => change(blocks.filter((_, j) => j !== i))} className={secondary}>
                <Trash2 className="h-4 w-4 text-rose-600" />
              </button>
            </div>
          </div>
          <Field
            label={b.kind === 'image' ? 'Alt text / caption' : b.kind === 'button' ? 'Button label' : 'Content'}
            value={b.text}
            change={(text) => update(i, { text })}
            area={b.kind === 'text'}
          />
          {b.kind === 'image' && <ImageField label="Image URL" value={b.url} change={(url) => update(i, { url })} />}
          {b.kind === 'button' && <Field label="Link URL" value={b.url} change={(url) => update(i, { url })} />}
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        {(['heading', 'text', 'image', 'button'] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            disabled={blocks.length >= 25}
            onClick={() =>
              change([
                ...blocks,
                {
                  id: uid(),
                  kind,
                  text: kind === 'heading' ? 'New heading' : kind === 'button' ? 'Start Prep' : kind === 'text' ? 'Write your message here.' : '',
                  url: kind === 'image' ? '/images/hero-armed-forces.jpg' : kind === 'button' ? '/prep' : '',
                },
              ])
            }
            className={secondary}
          >
            <Plus className="h-4 w-4" />
            {kind}
          </button>
        ))}
      </div>
    </div>
  )
}

type Tab = 'overview' | 'site' | 'home' | 'seo' | 'media' | 'backups' | 'email' | 'history'
const tabs = [
  ['overview', 'Overview', Layout],
  ['site', 'Brand & Banner', Palette],
  ['home', 'Homepage Hero', Globe],
  ['seo', 'SEO Metadata', Globe],
  ['media', 'Media Library', ImageIcon],
  ['backups', 'Backups', History],
  ['email', 'Email Templates', Mail],
  ['history', 'Revisions', History],
] as const

export default function CmsEditor() {
  const [doc, setDoc] = useState<CmsDocument>(defaultDocument)
  const [draft, setDraft] = useState<CmsSettings>(doc.draft)
  const [tab, setTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const dirty = JSON.stringify(doc.draft) !== JSON.stringify(draft)
  const patch = (p: Partial<CmsSettings>) => setDraft((d) => ({ ...d, ...p }))

  async function load() {
    setLoading(true)
    setError('')
    try {
      const r = await fetch('/api/admin/cms', { cache: 'no-store' })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || 'Could not load editor')
      setDoc(d)
      setDraft(d.draft)
      setReady(true)
    } catch (e) {
      setReady(false)
      setError(e instanceof Error ? e.message : 'Could not load CMS')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function save(action: 'save' | 'publish' | 'restore', index?: number) {
    if (busy || !ready) return
    setBusy(true)
    setError('')
    setStatus('')
    try {
      const r = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, version: doc.version, settings: draft, index }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || 'Could not save')
      setDoc(d)
      setDraft(d.draft)
      setStatus(
        action === 'publish'
          ? 'Published live to the Armed Forces website.'
          : action === 'restore'
            ? 'Revision restored to draft.'
            : 'Draft saved.'
      )
      if (action === 'publish') window.dispatchEvent(new Event('cms-published'))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save changes')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin" className="text-sm font-bold text-[#B8212E] hover:underline">
            ← Back to Admin Operations
          </Link>
          <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-[#0A192F]">
            Armed Forces Website Editor
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {dirty
              ? 'Unsaved draft changes'
              : doc.publishedAt
                ? 'Last published ' + new Date(doc.publishedAt).toLocaleString()
                : 'Using default Armed Forces branding'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/" target="_blank" className={secondary}>
            <Eye className="h-4 w-4" /> View live
          </Link>
          <button type="button" disabled={busy || !ready} onClick={() => save('save')} className={secondary}>
            <Save className="h-4 w-4" /> Save draft
          </button>
          <button type="button" disabled={busy || !ready} onClick={() => save('publish')} className={primary}>
            <Globe className="h-4 w-4" /> {busy ? 'Saving…' : 'Publish'}
          </button>
        </div>
      </header>

      {status && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">
          {status}
        </div>
      )}
      {error && (
        <div className="mb-4 flex flex-wrap justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          {error}
          <button type="button" className="font-bold underline" onClick={load}>
            Reload
          </button>
        </div>
      )}

      {loading ? (
        <div className={panel}>Loading editor…</div>
      ) : !ready ? (
        <div className={panel}>Editor unavailable. Check your admin login and Supabase connection.</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="space-y-3">
            <nav aria-label="Editor sections" className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-2 lg:grid-cols-1">
              {tabs.map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                    tab === id
                      ? 'bg-[#0A192F] text-[#D4AF37]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              ))}
            </nav>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm space-y-2">
              <p className="font-black text-[#0A192F]">Operations Links</p>
              <div className="grid gap-1.5 text-slate-600">
                <Link href="/admin" className="hover:text-[#B8212E]">Orders &amp; Payments</Link>
                <Link href="/admin?section=quiz" className="hover:text-[#B8212E]">Mock Quizzes</Link>
                <Link href="/admin?section=users" className="hover:text-[#B8212E]">Candidates &amp; ISSB</Link>
                <Link href="/admin?section=chat" className="hover:text-[#B8212E]">Live Support Chat</Link>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-4">
            {tab === 'overview' && <Overview doc={doc} draft={draft} patch={patch} replaceDraft={setDraft} />}
            {tab === 'seo' && <SeoTools doc={doc} draft={draft} patch={patch} replaceDraft={setDraft} />}
            {tab === 'media' && <MediaTools doc={doc} draft={draft} patch={patch} replaceDraft={setDraft} />}
            {tab === 'backups' && <BackupTools doc={doc} draft={draft} patch={patch} replaceDraft={setDraft} />}
            {tab === 'email' && <EmailTools />}
            {tab === 'site' && (
              <>
                <section className={panel}>
                  <h2 className="text-lg font-black text-[#0A192F]">Brand Identity</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Platform name" value={draft.brandName} change={(brandName) => patch({ brandName })} />
                    <Field label="Tagline" value={draft.tagline} change={(tagline) => patch({ tagline })} />
                    <ImageField label="Logo URL" value={draft.logo} change={(logo) => patch({ logo })} />
                    <Field label="Accent color" type="color" value={draft.accent} change={(accent) => patch({ accent })} />
                  </div>
                  <Field label="Footer description" area value={draft.footerText} change={(footerText) => patch({ footerText })} />
                </section>
                <section className={panel}>
                  <h2 className="text-lg font-black text-[#0A192F]">Announcement Bar</h2>
                  <Toggle
                    label="Show top announcement bar (e.g. PMA 158 Registration Open)"
                    checked={draft.showAnnouncement}
                    change={(showAnnouncement) => patch({ showAnnouncement })}
                  />
                  <Field label="Announcement text" value={draft.announcement} change={(announcement) => patch({ announcement })} />
                  <Field label="Optional link" value={draft.announcementLink} change={(announcementLink) => patch({ announcementLink })} placeholder="/army/pma-long-course" />
                </section>
              </>
            )}
            {tab === 'home' && (
              <div className="grid gap-4 xl:grid-cols-2">
                <section className={panel}>
                  <h2 className="text-lg font-black text-[#0A192F]">Homepage Hero &amp; Extra Blocks</h2>
                  <Field label="Hero headline" value={draft.homeTitle} change={(homeTitle) => patch({ homeTitle })} />
                  <Field label="Hero description" area value={draft.homeText} change={(homeText) => patch({ homeText })} />
                  <h3 className="font-bold text-[#0A192F] pt-2">Optional Extra Content Blocks</h3>
                  <BlockEditor blocks={draft.homeBlocks} change={(homeBlocks) => patch({ homeBlocks })} />
                </section>
                <section className={panel}>
                  <h2 className="font-bold text-[#0A192F]">Live Preview</h2>
                  <PageCanvas
                    page={{
                      id: 'home',
                      slug: 'home',
                      title: draft.homeTitle,
                      description: draft.homeText,
                      blocks: draft.homeBlocks,
                    }}
                    accent={draft.accent}
                  />
                </section>
              </div>
            )}
            {tab === 'history' && (
              <section className={panel}>
                <h2 className="text-lg font-black text-[#0A192F]">Revision History</h2>
                {doc.revisions.length === 0 ? (
                  <p className="text-sm text-slate-500">No previous published revisions yet.</p>
                ) : (
                  doc.revisions.map((r, i) => (
                    <div key={r.at} className="flex flex-wrap justify-between gap-3 rounded-xl border p-3">
                      <div>
                        <p className="font-semibold">{new Date(r.at).toLocaleString()}</p>
                        <p className="text-xs text-slate-500">{r.snapshot.homeBlocks.length} home blocks</p>
                      </div>
                      <button type="button" disabled={busy} className={secondary} onClick={() => save('restore', i)}>
                        Restore to draft
                      </button>
                    </div>
                  ))
                )}
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
