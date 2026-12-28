'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { CheckCircle2, Download, Smartphone } from 'lucide-react'

type InstallEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function LearningInstall() {
  const deferredPrompt = useRef<InstallEvent | null>(null)
  const installInProgress = useRef(false)
  const helpId = useId()
  const [info, setInfo] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const displayMode = window.matchMedia('(display-mode: standalone)')
    const syncDisplayMode = () => setInstalled(
      displayMode.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true,
    )
    syncDisplayMode()
    displayMode.addEventListener('change', syncDisplayMode)

    const capturePrompt = (event: Event) => {
      event.preventDefault()
      deferredPrompt.current = event as InstallEvent
    }
    const onInstalled = () => {
      deferredPrompt.current = null
      setInstalled(true)
      setInfo(false)
      setNotice('')
    }
    window.addEventListener('beforeinstallprompt', capturePrompt)
    window.addEventListener('appinstalled', onInstalled)

    // Keep the app scoped to the academic learning hub. No account or private pages are cached.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/learning-sw.js', { scope: '/learn' }).catch(() => {})
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', capturePrompt)
      window.removeEventListener('appinstalled', onInstalled)
      displayMode.removeEventListener('change', syncDisplayMode)
      deferredPrompt.current = null
    }
  }, [])

  async function install() {
    if (installInProgress.current) return
    const prompt = deferredPrompt.current
    setNotice('')
    if (!prompt) {
      setInfo(value => !value)
      return
    }
    // A captured browser prompt can only be used once.
    deferredPrompt.current = null
    installInProgress.current = true
    setBusy(true)
    setInfo(false)
    try {
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome !== 'accepted') setInfo(true)
      else setNotice('If the browser completes installation, the app will appear on your device.')
    } catch {
      setInfo(true)
    } finally {
      installInProgress.current = false
      setBusy(false)
    }
  }

  return (
    <section aria-label="Install the academic learning app" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
            <Smartphone size={23} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-bold text-slate-900">Engineer Yasin Learning App</h2>
            <p className="mt-1 text-sm text-slate-600">Install the academic learning hub on your phone or computer. No APK needed.</p>
          </div>
        </div>
        {installed ? (
          <p role="status" className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
            <CheckCircle2 size={18} aria-hidden="true" /> App installed
          </p>
        ) : (
          <button
            type="button"
            aria-expanded={info}
            aria-controls={helpId}
            disabled={busy}
            onClick={install}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            <Download size={19} aria-hidden="true" /> {busy ? 'Opening installer…' : 'Download App'}
          </button>
        )}
      </div>
      {!installed && notice && <p role="status" className="mt-3 text-sm text-slate-600">{notice}</p>}
      <div id={helpId} hidden={!info || installed} className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-600">
        <h3 className="font-bold text-slate-900">Install using your browser</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li><strong>Android:</strong> Open in Chrome or another compatible browser, then choose Install app or Add to Home screen from its menu.</li>
          <li><strong>iPhone or iPad:</strong> Open in Safari, tap Share, then Add to Home Screen.</li>
          <li><strong>Desktop:</strong> Use the install icon in the address bar or the browser’s install app menu, if available.</li>
        </ul>
        <p className="mt-3">If your browser does not offer installation, you can keep using the learning hub normally. Internet is required for live learning pages; offline guides are available separately.</p>
      </div>
    </section>
  )
}
