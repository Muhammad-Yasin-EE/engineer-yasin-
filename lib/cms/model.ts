import { brand } from '../data/brand'

export const CMS_ID = 'cms:forces:v1'

export type Block = {
  id: string
  kind: 'heading' | 'text' | 'image' | 'button'
  text: string
  url: string
}

export type SeoEntry = { title: string; description: string; noIndex: boolean }
export const seoRoutes = ['army', 'navy', 'paf', 'issb', 'quizzes', 'prep'] as const
export type SeoRoute = (typeof seoRoutes)[number]
export type SeoSettings = Record<SeoRoute, SeoEntry>

export const defaultSeo = (): SeoSettings => ({
  army: {
    title: 'Pakistan Army Test Prep | PMA, TCC, LCC, AFNS & Soldier',
    description:
      'Complete initial screening preparation, verbal, non-verbal and academic tests for Pakistan Army entries.',
    noIndex: false,
  },
  navy: {
    title: 'Pakistan Navy Test Prep | PN Cadet, SSC, Marines & Sailor',
    description:
      'Online computerized screening tests, intelligence batteries and syllabus guides for Pakistan Navy.',
    noIndex: false,
  },
  paf: {
    title: 'Pakistan Air Force Test Prep | GD Pilot, CAE & Airmen',
    description:
      'Prepare for PAF GD Pilot, Aeronautical Engineering, Air Defence, Admin, IT and Airmen initial tests.',
    noIndex: false,
  },
  issb: {
    title: 'ISSB Preparation Hub | Psychology, GTO & DP Interview',
    description:
      'Master ISSB WAT, SCT, SRT, TAT, GTO tactical tasks and Deputy President interviews with AI simulators.',
    noIndex: false,
  },
  quizzes: {
    title: 'Armed Forces Mock Tests Vault | Engineer Yasin',
    description:
      'Timed verbal, non-verbal and academic mock quizzes for Pakistan Army, Navy, PAF and ISSB.',
    noIndex: false,
  },
  prep: {
    title: 'Initial Screening Test Hub | Engineer Yasin',
    description:
      'Practice authentic 84 Verbal, 64 Non-Verbal and 50 Academic screening tests for Pakistan Armed Forces.',
    noIndex: false,
  },
})

export type CmsPage = {
  id: string
  slug: string
  title: string
  description: string
  blocks: Block[]
  seoTitle?: string
  noIndex?: boolean
}

export type CmsSettings = {
  brandName: string
  tagline: string
  logo: string
  accent: string
  footerText: string
  announcement: string
  announcementLink: string
  showAnnouncement: boolean
  homeTitle: string
  homeText: string
  homeBlocks: Block[]
  seo?: SeoSettings
  pages: CmsPage[]
}

export type Revision = { at: string; snapshot: CmsSettings }
export type ContentBackup = { at: string; version: number; snapshot: CmsSettings }
export type CmsDocument = {
  backups?: ContentBackup[]
  version: number
  draft: CmsSettings
  published: CmsSettings | null
  revisions: Revision[]
  publishedAt: string | null
}

export function defaultSettings(): CmsSettings {
  return {
    brandName: brand.name,
    tagline: brand.tagline,
    logo: brand.logoLockup,
    accent: brand.accent,
    footerText: brand.footer,
    showAnnouncement: false,
    announcement: '',
    announcementLink: '',
    homeTitle: brand.title,
    homeText: brand.description,
    homeBlocks: [],
    seo: defaultSeo(),
    pages: [],
  }
}

export function defaultDocument(): CmsDocument {
  return {
    version: 0,
    draft: defaultSettings(),
    published: null,
    revisions: [],
    publishedAt: null,
  }
}

export function safeUrl(value: string, local = true): boolean {
  if (!value || value.length > 1400 || /[\u0000-\u0020\\]/.test(value)) return false
  if (local && value.startsWith('/') && !value.startsWith('//')) return true
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password
  } catch {
    return false
  }
}

const validId = (s: string) => /^[a-z0-9][a-z0-9_-]{0,99}$/i.test(s)
const isObject = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v)

function str(v: unknown, field: string, max: number, optional = false): string {
  if (typeof v !== 'string' || v.length > max || (!optional && !v.trim())) {
    throw new Error('Check ' + field + ' (maximum ' + max + ' characters).')
  }
  return v
}

function url(v: unknown, field: string, optional = false, local = true): string {
  const s = str(v, field, 1400, optional)
  if (s && !safeUrl(s, local)) throw new Error('Use HTTPS or a valid internal path for ' + field + '.')
  return s
}

function bool(v: unknown, field: string) {
  if (typeof v !== 'boolean') throw new Error('Invalid ' + field)
  return v
}

function list(v: unknown, max: number, field: string): unknown[] {
  if (!Array.isArray(v) || v.length > max) throw new Error('Maximum ' + max + ' ' + field + '.')
  return v
}

function unique<T>(items: T[], key: (x: T) => string, field: string): T[] {
  if (new Set(items.map(key)).size !== items.length) throw new Error('Duplicate ' + field + '.')
  return items
}

function identifier(v: unknown, field: string) {
  const s = str(v, field, 100)
  if (!validId(s)) throw new Error('Invalid ' + field)
  return s
}

function blocks(v: unknown): Block[] {
  return unique(
    list(v, 25, 'blocks').map((b) => {
      if (!isObject(b) || !['heading', 'text', 'image', 'button'].includes(String(b.kind))) {
        throw new Error('Invalid block')
      }
      const kind = b.kind as Block['kind']
      return {
        id: identifier(b.id, 'block ID'),
        kind,
        text: str(b.text, 'block text', kind === 'text' ? 6000 : 2000, true),
        url: kind === 'image' || kind === 'button' ? url(b.url, 'block URL', false) : '',
      }
    }),
    (x) => x.id,
    'block IDs'
  )
}

export function validateSettings(v: unknown): CmsSettings {
  if (!isObject(v)) throw new Error('Invalid CMS document')
  if (typeof v.accent !== 'string' || !/^#[0-9a-f]{6}$/i.test(v.accent)) {
    throw new Error('Choose a valid accent colour.')
  }

  const pages = unique(
    list(v.pages ?? [], 25, 'pages').map((p) => {
      if (!isObject(p)) throw new Error('Invalid page')
      const slug = str(p.slug, 'page slug', 80)
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error('Page URLs use lowercase letters, digits and hyphens.')
      }
      return {
        id: identifier(p.id, 'page ID'),
        slug,
        title: str(p.title, 'page title', 140),
        description: str(p.description ?? '', 'page description', 300, true),
        blocks: blocks(p.blocks ?? []),
        ...(p.seoTitle !== undefined ? { seoTitle: str(p.seoTitle, 'SEO title', 100, true) } : {}),
        ...(p.noIndex !== undefined ? { noIndex: bool(p.noIndex, 'index setting') } : {}),
      }
    }),
    (x) => x.slug,
    'page URLs'
  )
  unique(pages, (x) => x.id, 'page IDs')

  const seo = defaultSeo()
  if (isObject(v.seo)) {
    for (const route of seoRoutes) {
      const entry = v.seo[route]
      if (isObject(entry)) {
        seo[route] = {
          title: str(entry.title, 'SEO title', 100),
          description: str(entry.description, 'SEO description', 300),
          noIndex: bool(entry.noIndex, 'SEO indexing'),
        }
      }
    }
  }

  const s: CmsSettings = {
    brandName: str(v.brandName, 'brand name', 45),
    tagline: str(v.tagline ?? '', 'tagline', 60, true),
    logo: url(v.logo, 'logo'),
    accent: v.accent,
    footerText: str(v.footerText ?? '', 'footer text', 1000, true),
    announcement: str(v.announcement ?? '', 'announcement', 240, true),
    announcementLink: url(v.announcementLink ?? '', 'announcement link', true),
    showAnnouncement: bool(v.showAnnouncement ?? false, 'announcement setting'),
    homeTitle: str(v.homeTitle, 'home title', 140),
    homeText: str(v.homeText ?? '', 'home text', 2000, true),
    homeBlocks: blocks(v.homeBlocks ?? []),
    seo,
    pages,
  }

  if (JSON.stringify(s).length > 180000) {
    throw new Error('Content is too large. Split long sections into shorter blocks.')
  }
  return s
}

export function nextDocument(
  current: CmsDocument,
  action: 'save' | 'publish' | 'restore',
  input: unknown,
  index?: number
): CmsDocument {
  const prior = current.backups || []
  const snapshot =
    current.version > 0 &&
    (!prior[0] || JSON.stringify(prior[0].snapshot) !== JSON.stringify(current.draft))
      ? [{ at: new Date().toISOString(), version: current.version, snapshot: current.draft }, ...prior].slice(0, 5)
      : prior

  if (action === 'restore') {
    if (!Number.isInteger(index) || index === undefined || !current.revisions[index]) {
      throw new Error('Revision not found.')
    }
    return {
      ...current,
      backups: snapshot,
      version: current.version + 1,
      draft: current.revisions[index].snapshot,
    }
  }

  const draft = validateSettings(input)
  if (action === 'save') {
    return { ...current, backups: snapshot, draft, version: current.version + 1 }
  }

  const at = new Date().toISOString()
  const revisions =
    current.published && current.publishedAt
      ? [{ at: current.publishedAt, snapshot: current.published }, ...current.revisions].slice(0, 8)
      : current.revisions
  return {
    version: current.version + 1,
    draft,
    published: draft,
    publishedAt: at,
    revisions,
    backups: snapshot,
  }
}
