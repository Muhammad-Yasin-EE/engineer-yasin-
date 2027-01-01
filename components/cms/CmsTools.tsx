'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  type CmsDocument,
  type CmsSettings,
  defaultSeo,
  seoRoutes,
  validateSettings,
  safeUrl,
} from '@/lib/cms/model'
import { authEmailTemplates, authEmailHtml } from '@/lib/cms/emailTemplates'

type Media = { name: string; url: string; bytes: number | null; createdAt: string }
const panel = 'min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4'
const button =
  'inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50'
const primary =
  'inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0A192F] px-3 py-2 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-50'
const input = 'min-w-0 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900'

type Props = {
  doc: CmsDocument
  draft: CmsSettings
  patch: (v: Partial<CmsSettings>) => void
  replaceDraft: (v: CmsSettings) => void
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-black text-[#0A192F]">{value}</p>
    </div>
  )
}

export function Overview({ doc, draft }: Props) {
  const [profiles, setProfiles] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    fetch('/api/admin/overview', { cache: 'no-store' })
      .then(async (r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d) setProfiles(d.profiles ?? null)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Registered Candidates" value={profiles ?? '—'} />
        <Stat label="Published Pages" value={doc.published?.pages.length ?? 0} />
        <Stat label="Home Blocks" value={draft.homeBlocks.length} />
        <Stat label="Saved Backups" value={doc.backups?.length ?? 0} />
      </section>
      <section className={panel}>
        <h2 className="text-lg font-black text-[#0A192F]">Armed Forces Website Editor</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Customize your brand title, announcement banner, homepage hero headline, SEO metadata for Army/Navy/PAF/ISSB, and uploaded media. To manage mock quizzes, payment orders, candidate premium passes, or ISSB evaluations, use the main Admin Dashboard.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin" className={primary}>
            Open Operations Dashboard
          </Link>
          <Link href="/" target="_blank" className={button}>
            Preview Live Homepage
          </Link>
        </div>
      </section>
    </>
  )
}

export function SeoTools({ draft, patch }: Props) {
  const seo = draft.seo || defaultSeo()
  return (
    <section className={panel}>
      <h2 className="text-lg font-black text-[#0A192F]">Armed Forces Search Metadata (SEO)</h2>
      <p className="text-sm text-slate-600">
        Update titles and descriptions for the main Armed Forces hubs. Changes go live after you click Publish.
      </p>
      {seoRoutes.map((route) => (
        <div key={route} className="space-y-3 rounded-xl border border-slate-200 p-4">
          <h3 className="font-black text-[#0A192F]">/{route}</h3>
          <label className="block text-sm font-medium text-slate-700">
            Search title
            <input
              maxLength={100}
              className={input + ' mt-1'}
              value={seo[route].title}
              onChange={(e) =>
                patch({ seo: { ...seo, [route]: { ...seo[route], title: e.target.value } } })
              }
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Search description
            <textarea
              maxLength={300}
              className={input + ' mt-1'}
              rows={2}
              value={seo[route].description}
              onChange={(e) =>
                patch({
                  seo: { ...seo, [route]: { ...seo[route], description: e.target.value } },
                })
              }
            />
          </label>
          <label className="flex gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={seo[route].noIndex}
              onChange={(e) =>
                patch({ seo: { ...seo, [route]: { ...seo[route], noIndex: e.target.checked } } })
              }
            />
            Hide from search indexing
          </label>
        </div>
      ))}
      <Link href="/sitemap.xml" target="_blank" className="text-sm font-bold text-[#B8212E] underline">
        View live sitemap.xml
      </Link>
    </section>
  )
}

export function MediaTools({ draft, patch }: Props) {
  const [files, setFiles] = useState<Media[]>([])
  const [busy, setBusy] = useState(false)
  const [page, setPage] = useState(0)
  const [more, setMore] = useState(false)
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState('')

  const used = Array.from(
    new Set([
      draft.logo,
      ...draft.homeBlocks.filter((b) => b.kind === 'image').map((b) => b.url),
      ...draft.pages.flatMap((p) => p.blocks.filter((b) => b.kind === 'image').map((b) => b.url)),
    ])
  ).filter((u) => safeUrl(u))

  async function load(p = 0) {
    setBusy(true)
    setMessage('')
    try {
      const r = await fetch('/api/admin/media?page=' + p, { cache: 'no-store' })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error)
      setFiles(d.files)
      setMore(d.hasMore)
      setPage(p)
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Cannot load library')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function upload(f: File) {
    if (f.size > 4 * 1024 * 1024) {
      setMessage('Maximum size 4 MB.')
      return
    }
    setBusy(true)
    setMessage('')
    try {
      const form = new FormData()
      form.append('file', f)
      const r = await fetch('/api/admin/media', { method: 'POST', body: form })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error)
      await load(0)
      setMessage('Image uploaded successfully.')
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  function replace(oldUrl: string, newUrl: string) {
    if (!oldUrl || !safeUrl(newUrl)) return
    const mapBlocks = (b: CmsSettings['homeBlocks']) =>
      b.map((x) => (x.kind === 'image' && x.url === oldUrl ? { ...x, url: newUrl } : x))
    patch({
      logo: draft.logo === oldUrl ? newUrl : draft.logo,
      homeBlocks: mapBlocks(draft.homeBlocks),
      pages: draft.pages.map((p) => ({ ...p, blocks: mapBlocks(p.blocks) })),
    })
    setMessage('Draft image references updated. Publish to apply.')
  }

  return (
    <section className={panel}>
      <div className="flex flex-wrap justify-between gap-2">
        <h2 className="text-lg font-black text-[#0A192F]">Media Library</h2>
        <label className={primary + ' cursor-pointer'}>
          {busy ? 'Working…' : 'Upload image'}
          <input
            className="sr-only"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={(e) => {
              if (e.target.files?.[0]) upload(e.target.files[0])
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {message && <p className="text-sm font-medium text-slate-700">{message}</p>}
      <label className="block text-sm font-medium text-slate-700">
        Image currently used in draft
        <select className={input + ' mt-1'} value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">Choose image to replace</option>
          {used.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </label>
      {files.length === 0 && !busy && (
        <p className="text-sm text-slate-500">No custom media uploaded yet.</p>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {files.map((f) => (
          <div key={f.name} className="space-y-2 rounded-xl border border-slate-200 p-3">
            <img
              src={f.url}
              alt="Uploaded media"
              loading="lazy"
              className="aspect-video w-full rounded-lg bg-slate-100 object-contain"
            />
            <p className="text-xs text-slate-500">{f.bytes ? Math.round(f.bytes / 1024) + ' KB' : 'Image'}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={button}
                onClick={() =>
                  navigator.clipboard
                    .writeText(f.url)
                    .then(() => setMessage('URL copied.'))
                    .catch(() => setMessage('Copy failed.'))
                }
              >
                Copy URL
              </button>
              <button
                type="button"
                className={button}
                onClick={() => {
                  patch({ logo: f.url })
                  setMessage('Logo updated in draft.')
                }}
              >
                Use as logo
              </button>
              <button
                type="button"
                className={button}
                disabled={!selected}
                onClick={() => replace(selected, f.url)}
              >
                Replace
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="button" disabled={busy || page === 0} onClick={() => load(page - 1)} className={button}>
          Previous
        </button>
        <button type="button" disabled={busy || !more} onClick={() => load(page + 1)} className={button}>
          Next
        </button>
      </div>
    </section>
  )
}

export function BackupTools({ doc, draft, replaceDraft }: Props) {
  const [message, setMessage] = useState('')

  function download() {
    try {
      const settings = validateSettings(draft)
      const blob = new Blob(
        [
          JSON.stringify(
            { format: 'engineer-yasin-forces-cms-v1', exportedAt: new Date().toISOString(), settings },
            null,
            2
          ),
        ],
        { type: 'application/json' }
      )
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'engineer-yasin-forces-cms-' + new Date().toISOString().slice(0, 10) + '.json'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Backup validation failed.')
    }
  }

  async function restore(f: File) {
    try {
      if (f.size > 900000) throw new Error('Backup too large')
      const data = JSON.parse(await f.text())
      const settings = validateSettings(data.settings)
      if (confirm('Replace your current draft with this backup?')) {
        replaceDraft(settings)
        setMessage('Backup imported into draft. Review and publish.')
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Invalid backup file')
    }
  }

  return (
    <section className={panel}>
      <h2 className="text-lg font-black text-[#0A192F]">CMS Content Backups</h2>
      <p className="text-sm text-slate-600">
        Export or restore your site branding, hero text, and announcement settings.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={download} className={primary}>
          Download draft backup
        </button>
        <label className={button + ' cursor-pointer'}>
          Import backup
          <input
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.[0]) restore(e.target.files[0])
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {message && <p className="text-sm text-slate-700">{message}</p>}
      {(doc.backups || []).length === 0 ? (
        <p className="text-sm text-slate-500">No automatic backups yet.</p>
      ) : (
        (doc.backups || []).map((b) => (
          <div className="flex flex-wrap justify-between items-center gap-2 rounded-xl border p-3" key={b.version + '-' + b.at}>
            <div>
              <p className="font-semibold">Version {b.version}</p>
              <p className="text-xs text-slate-500">{new Date(b.at).toLocaleString()}</p>
            </div>
            <button
              type="button"
              className={button}
              onClick={() => {
                if (confirm('Replace draft with this saved version?')) {
                  replaceDraft(validateSettings(b.snapshot))
                  setMessage('Restored to draft.')
                }
              }}
            >
              Restore
            </button>
          </div>
        ))
      )}
    </section>
  )
}

export function EmailTools() {
  const [message, setMessage] = useState('')
  return (
    <section className={panel}>
      <h2 className="text-lg font-black text-[#0A192F]">Auth Email Templates</h2>
      <p className="text-sm text-slate-600">
        Copy branded signup and password-reset HTML templates into your Supabase Auth settings.
      </p>
      {authEmailTemplates.map((t) => (
        <div key={t.id} className="space-y-3 rounded-xl border p-4">
          <h3 className="font-bold text-[#0A192F]">{t.name}</h3>
          <textarea className={input + ' text-xs'} readOnly rows={4} value={authEmailHtml(t)} />
          <button
            type="button"
            className={button}
            onClick={() =>
              navigator.clipboard
                .writeText(authEmailHtml(t))
                .then(() => setMessage('Template copied.'))
                .catch(() => setMessage('Copy failed.'))
            }
          >
            Copy HTML
          </button>
        </div>
      ))}
      {message && <p className="text-sm text-slate-700">{message}</p>}
    </section>
  )
}
