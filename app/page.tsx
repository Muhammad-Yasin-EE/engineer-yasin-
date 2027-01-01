import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  Shield,
  Brain,
  Users,
  UserCheck,
  Clock,
  Layers,
  Calendar,
  MapPin,
  Award,
  CheckCircle2,
  Sparkles,
  Target,
  Flame,
} from 'lucide-react'
import { readPublishedCms } from '@/lib/cms/store'
import { defaultSettings } from '@/lib/cms/model'
import { brand } from '@/lib/data/brand'
import { Blocks } from '@/components/cms/Blocks'
import { editorialGuides } from '@/lib/data/editorialGuides'

export const revalidate = 60

export const metadata: Metadata = {
  verification: { google: 'iaU2_Hp5hUN7HFHWjHeg2ygoKEehwU8jb9-0HTDpIU8' },
  title: { absolute: 'Engineer Yasin | Pakistan Armed Forces Preparation Hub' },
  description: brand.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Engineer Yasin | Pakistan Armed Forces Preparation Hub',
    description: brand.description,
    url: '/',
    images: [{ url: '/images/hero-armed-forces.jpg', alt: 'Pakistan Armed Forces Preparation Hub' }],
  },
}

const forcesBranches = [
  {
    name: 'Pakistan Army',
    subtitle: 'PMA Long Course, TCC, LCC, AFNS, Soldier & AMC',
    href: '/army',
    emblem: '/images/pak_army_emblem.jpg',
    cover: '/images/cards-v2/branch-army.webp',
    topBar: 'bg-emerald-600',
    accentText: 'text-emerald-700',
    borderHover: 'hover:border-emerald-500',
    badge: '7 Entry Courses',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    name: 'Pakistan Navy',
    subtitle: 'PN Cadet, SSC, Marines, Sailor, PNEC & Civilian',
    href: '/navy',
    emblem: '/images/pak_navy_emblem.jpg',
    cover: '/images/cards-v2/branch-navy.webp',
    topBar: 'bg-[#0A192F]',
    accentText: 'text-[#0A192F]',
    borderHover: 'hover:border-[#0A192F]',
    badge: '6 Entry Courses',
    badgeBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    name: 'Pakistan Air Force',
    subtitle: 'GD Pilot, Aeronautical, Air Defence, Admin & Airmen',
    href: '/paf',
    emblem: '/images/pak_paf_emblem.jpg',
    cover: '/images/cards-v2/branch-paf.webp',
    topBar: 'bg-sky-600',
    accentText: 'text-sky-700',
    borderHover: 'hover:border-sky-500',
    badge: '8 Entry Courses',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
]

const initialTestModules = [
  {
    title: 'Verbal Intelligence',
    image: '/images/cards-v2/verbal.webp',
    meta: '84 MCQs · 30 Mins',
    desc: 'Series, coding-decoding, analogies, synonyms, odd-one-out & quick reasoning batteries.',
    href: '/prep/armed-forces',
    icon: Target,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    title: 'Non-Verbal Diagrams',
    image: '/images/cards-v2/nonverbal.webp',
    meta: '64 Diagrams · 30 Mins',
    desc: 'Interactive vector puzzles, rotations, mirror matrices & pattern completion drills.',
    href: '/prep/quiz/non-verbal-intelligence-test-1',
    icon: Flame,
    accent: 'text-[#B8212E] bg-rose-50 border-rose-200',
  },
  {
    title: 'Forces Academic Tests',
    image: '/images/cards-v2/academic.webp',
    meta: '50 MCQs · 25 Mins',
    desc: 'Physics, Maths, English, Pak Studies & GK tests built specifically for PMA, Navy & PAF.',
    href: '/quizzes',
    icon: Clock,
    accent: 'text-[#0A192F] bg-slate-100 border-slate-300',
  },
]

const issbDimensions = [
  {
    day: 'Day 1',
    title: 'Psychology (WAT / TAT / SCT)',
    desc: 'Word Association, Sentence Completion (Eng & Urdu), SRT, Picture Stories, Pointer Story & Self-Description.',
    href: '/issb/psychologist',
    image: '/images/issb-psychology.jpg',
    badge: 'bg-purple-100 text-purple-800',
    icon: Brain,
  },
  {
    day: 'Day 2–3',
    title: 'GTO Tasks (GD / GPE / PGT)',
    desc: 'Group Discussion, Military Planning, Progressive & Half Group Tasks, Command Task, Obstacles & Snake Race.',
    href: '/issb/gto',
    image: '/images/issb-gto.jpg',
    badge: 'bg-emerald-100 text-emerald-800',
    icon: Users,
  },
  {
    day: 'Day 3–4',
    title: 'Deputy President Interview',
    desc: 'Fill your Bio-Data (PIF) and practice realistic 1-on-1 AI mock interviews under board pressure.',
    href: '/issb/deputy',
    image: '/images/cards-v2/interview.webp',
    badge: 'bg-amber-100 text-amber-900',
    icon: UserCheck,
  },
]

const candidateTools = [
  { title: 'ISSB Flashcards', image: '/images/cards-v2/flashcards.webp', desc: 'Quick swipe revision for Psych, GTO & Interview', href: '/flashcards', icon: Layers },
  { title: 'Study Planner', image: '/images/cards-v2/planner.webp', desc: 'Custom countdown plan for Army, Navy & PAF', href: '/study-planner', icon: Calendar },
  { title: 'Selection Centers', image: '/images/issb-psychology.jpg', desc: 'AS&RC, PNRC & PAF I&SC info across Pakistan', href: '/centers/army', icon: MapPin },
  { title: 'Ranks & Insignia', image: '/images/issb-header.jpg', desc: 'Army, Navy & Air Force rank hierarchy guide', href: '/ranks/army', icon: Award },
]

export default async function Home() {
  const cms = (await readPublishedCms()) || defaultSettings()

  return (
    <div className="min-w-0 bg-slate-50">
      {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#0A192F] text-white">
        <Image
          src="/images/hero-armed-forces.jpg"
          alt="Pakistan Armed Forces Preparation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F] via-[#0A192F]/90 to-[#0A192F]/55" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-24">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-[#0A192F] shadow-sm">
              <Shield className="h-3.5 w-3.5" />
              Pakistan Armed Forces Prep Hub
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              {cms.homeTitle || brand.title}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {cms.homeText || brand.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/prep"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#B8212E] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#B8212E]/25 hover:bg-[#961A25] transition-colors"
              >
                Start Initial Test <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/issb"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#D4AF37]/70 bg-white/5 px-6 py-3 text-sm font-bold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A192F] transition-colors"
              >
                Explore ISSB Suite
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-slate-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              Army, Navy &amp; PAF initial screening + AI-assisted ISSB simulators
            </p>
          </div>

          {/* Right Stat Strip (Matches Mockup) */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-5 backdrop-blur-md shadow-2xl lg:self-end">
            {[
              { value: '3 Forces', label: 'Army · Navy · PAF' },
              { value: '15+ AI', label: 'ISSB Simulators' },
              { value: '200+', label: 'Mock Tests' },
            ].map((s) => (
              <div key={s.label} className="min-w-0 text-center px-1">
                <p className="text-lg sm:text-2xl font-black text-white tabular-nums">{s.value}</p>
                <p className="mt-1 text-[10px] sm:text-xs font-medium text-slate-200 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHOOSE YOUR FORCE ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A192F]">
            Choose Your Force
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Select your branch for course-wise syllabus, eligibility, and authentic initial screening mock tests.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {forcesBranches.map((branch) => (
            <Link
              key={branch.href}
              href={branch.href}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${branch.borderHover} flex flex-col`}
            >
              <div className={`h-1.5 w-full ${branch.topBar}`} />
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100"><Image src={branch.cover} alt={`${branch.name} preparation illustration`} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover object-top group-hover:scale-105 transition-transform duration-500" /></div>
              <div className="p-6 flex flex-col flex-1 items-center text-center">
                <div className="relative h-16 w-16 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm mb-4">
                  <Image
                    src={branch.emblem}
                    alt={`${branch.name} emblem`}
                    fill
                    sizes="64px"
                    className="object-contain p-1.5 group-hover:scale-105 transition-transform"
                  />
                </div>
                <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider mb-2.5 ${branch.badgeBg}`}>
                  {branch.badge}
                </span>
                <h3 className="text-xl font-black text-[#0A192F]">{branch.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {branch.subtitle}
                </p>
                <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold ${branch.accentText} group-hover:gap-2.5 transition-all`}>
                  Start Prep <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── INITIAL SCREENING TEST MODULES ───────────────────────────────── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#B8212E]">
                Computerized Screening Prep
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black text-[#0A192F]">
                Initial Test Batteries
              </h2>
            </div>
            <Link href="/quizzes" className="inline-flex items-center gap-1 text-sm font-bold text-[#B8212E] hover:underline">
              Open Mock Vault <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {initialTestModules.map(({ title, meta, desc, href, image, icon: Icon, accent }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#B8212E] hover:bg-white hover:shadow-md flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 mb-4"><Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    {meta}
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#0A192F] group-hover:text-[#B8212E] transition-colors">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0A192F] group-hover:text-[#B8212E]">
                  Launch Test <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ISSB MASTER SUITE ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" /> 4-Day Board Preparation
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-[#0A192F]">
            ISSB Master Suite
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Train across all three ISSB assessment dimensions with guided practice and AI evaluation.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {issbDimensions.map(({ day, title, desc, href, image, badge, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#0A192F]">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width:767px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-[#0A192F]/25 to-transparent" />
                <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${badge}`}>
                  {day}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[#0A192F]">
                  <Icon className="h-5 w-5 text-[#B8212E] shrink-0" />
                  <h3 className="font-black text-base sm:text-lg">{title}</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B8212E]">
                  Open Simulator <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CANDIDATE TOOLS ──────────────────────────────────────────────── */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-black text-[#0A192F] mb-6">
            Essential Candidate Tools
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {candidateTools.map(({ title, desc, href, image, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:border-[#0A192F] hover:bg-white transition-all group"
              >
                <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-100 mb-4"><Image src={image} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <Icon className="h-6 w-6 text-[#B8212E] mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-[#0A192F]">{title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>

          {cms.homeBlocks && cms.homeBlocks.length > 0 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Blocks blocks={cms.homeBlocks} accent={cms.accent || brand.accent} />
            </div>
          )}

          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div><h2 className="text-2xl font-black text-[#0A192F]">Learn with original guides</h2><p className="mt-1 text-sm text-slate-600">Independent study methods, explanations and free practice.</p></div>
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-[#B8212E] hover:underline">All guides <ArrowRight size={16}/></Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {editorialGuides.filter(g => ['Reasoning','Study planning','ISSB'].includes(g.category)).map(g => <Link key={g.slug} href={`/blog/${g.slug}`} prefetch={false} className="rounded-xl border border-slate-200 p-4 hover:border-emerald-500">
                <BookOpen className="mb-3 h-5 w-5 text-emerald-700"/><h3 className="font-bold text-[#0A192F]">{g.title}</h3><p className="mt-2 text-sm text-slate-600">{g.summary}</p>
              </Link>)}
            </div>
            <Link href="/practice" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-3 text-sm font-bold text-white">Free original skills practice <ArrowRight size={16}/></Link>
          </section>

          {/* Bottom Pricing / Coaching CTA */}
          <div className="mt-10 rounded-3xl bg-[#0A192F] p-7 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800 shadow-xl">
            <div className="max-w-2xl">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#D4AF37]">
                Free &amp; Pro Preparation Passes
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black">
                Ready for Full ISSB &amp; Mock Test Access?
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Start free with timed mock tests, or unlock unlimited AI ISSB evaluations, coaching guidance, and premium test batteries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/pricing"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-black text-[#0A192F] hover:bg-amber-300 transition-colors"
              >
                View Pricing
              </Link>
              <Link
                href="/issb/coaching"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                ISSB Coaching
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
