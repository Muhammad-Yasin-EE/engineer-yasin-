import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { requireAdmin } from '@/lib/supabase/require-admin'

export const dynamic = 'force-dynamic'

export interface PortalItem {
  id: string
  type: 'scholarship' | 'job'
  category: string
  title: string
  organization?: string
  badgeOrFunding: string
  description?: string
  openingDate?: string
  closingDate?: string
  eligibility?: string
  applyUrl: string
  imageUrl: string
  createdAt?: string
}

async function getStore() {
  const { data, error } = await createAdminClient()
    .from('portal_content_items').select('id,item,deleted').order('created_at', { ascending: false })
  if (error) throw error
  return {
    customItems: (data || []).filter(row => !row.deleted && row.item).map(row => row.item as PortalItem),
    deletedIds: (data || []).filter(row => row.deleted).map(row => row.id as string),
  }
}

function safeWebUrl(value: unknown, allowLocal = false): value is string {
  if (typeof value !== 'string' || value.length > 2000) return false
  if (allowLocal && /^\/images\/[a-zA-Z0-9_./-]+$/.test(value)) return true
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
  } catch { return false }
}

const categories = {
  scholarship: ['international', 'national', 'intermediate', 'hec', 'women', 'germany'],
  job: ['bpsc', 'fpsc', 'ppsc', 'spsc', 'kppsc', 'ajkpsc', 'gbpsc'],
}

// Read access is intentionally public: the scholarship and jobs pages render these cards.
export async function GET() {
  try {
    return NextResponse.json(await getStore(), { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Portal read failed', error)
    return NextResponse.json({ error: 'Portal content is temporarily unavailable.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const denied = await requireAdmin()
    if (denied) return denied
    const input = await request.json()
    if (!input || (input.type !== 'scholarship' && input.type !== 'job')) {
      return NextResponse.json({ error: 'Invalid content type.' }, { status: 400 })
    }
    const type = input.type as PortalItem['type']
    if (!categories[type].includes(input.category) ||
        typeof input.title !== 'string' || !input.title.trim() || input.title.length > 200 ||
        typeof input.badgeOrFunding !== 'string' || !input.badgeOrFunding.trim() ||
        !safeWebUrl(input.applyUrl) || !safeWebUrl(input.imageUrl, true)) {
      return NextResponse.json({ error: 'Check title, category, funding and URL fields.' }, { status: 400 })
    }
    const optional = (key: string, max = 2000) => typeof input[key] === 'string' ? input[key].trim().slice(0, max) : undefined
    const editId = input.editId
    if (editId !== undefined && (typeof editId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(editId))) {
      return NextResponse.json({ error: 'Invalid existing card ID.' }, {status: 400})
    }
    const db = createAdminClient()
    const newItem: PortalItem = {
      id: editId || crypto.randomUUID(), type, category: input.category,
      title: input.title.trim(), badgeOrFunding: input.badgeOrFunding.trim().slice(0, 200),
      applyUrl: input.applyUrl, imageUrl: input.imageUrl,
      organization: optional('organization', 200), description: optional('description'),
      openingDate: optional('openingDate', 100), closingDate: optional('closingDate', 100),
      eligibility: optional('eligibility'), createdAt: new Date().toISOString(),
    }
    if (editId) {
      const {data,error} = await db.from('portal_content_items').update({item:newItem}).eq('id',editId).eq('deleted',false).eq('item->>type',type).select('id').maybeSingle()
      if (error) throw error
      if (!data) return NextResponse.json({error:'Card not found or already removed.'},{status:404})
    } else {
      const { error } = await db.from('portal_content_items').insert({id: newItem.id, item: newItem, deleted: false})
      if (error) throw error
    }
    return NextResponse.json({ success: true, item: newItem })
  } catch (error) {
    console.error('Portal creation failed', error)
    return NextResponse.json({ error: 'Could not create item. Check the database migration.' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const denied = await requireAdmin()
    if (denied) return denied
    const id = new URL(request.url).searchParams.get('id')
    if (!id || id.length > 200) return NextResponse.json({ error: 'A valid item ID is required.' }, { status: 400 })
    // Tombstones also hide predefined cards without changing their source files.
    const { error } = await createAdminClient().from('portal_content_items').upsert({ id, item: null, deleted: true })
    if (error) throw error
    return NextResponse.json({ success: true, deletedId: id })
  } catch (error) {
    console.error('Portal deletion failed', error)
    return NextResponse.json({ error: 'Could not remove item.' }, { status: 500 })
  }
}
