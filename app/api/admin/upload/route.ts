import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { requireAdmin } from '@/lib/supabase/require-admin'

const extensions: Record<string, string> = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp',
}
const MAX_BYTES = 4 * 1024 * 1024

export async function POST(request: Request) {
  try {
    const denied = await requireAdmin()
    if (denied) return denied
    const field = (await request.formData()).get('file')
    if (!(field instanceof File) || field.size === 0 || field.size > MAX_BYTES || !extensions[field.type]) {
      return NextResponse.json({ error: 'Choose a JPEG, PNG or WebP image under 4 MB.' }, { status: 400 })
    }
    const data = new Uint8Array(await field.arrayBuffer())
    const valid = field.type === 'image/jpeg'
      ? data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff
      : field.type === 'image/png'
      ? [137,80,78,71,13,10,26,10].every((b,i) => data[i] === b)
      : String.fromCharCode(...data.slice(0,4)) === 'RIFF' && String.fromCharCode(...data.slice(8,12)) === 'WEBP'
    if (!valid) return NextResponse.json({ error: 'The uploaded file is not a supported image.' }, { status: 400 })
    const filename = `${crypto.randomUUID()}.${extensions[field.type]}`
    const bucket = createAdminClient().storage.from('portal-images')
    const { error } = await bucket.upload(filename, data, { contentType: field.type, upsert: false })
    if (error) throw error
    return NextResponse.json({ success: true, url: bucket.getPublicUrl(filename).data.publicUrl, filename })
  } catch (error) {
    console.error('Portal image upload failed', error)
    return NextResponse.json({ error: 'Could not upload image. Check the portal-images storage configuration.' }, { status: 500 })
  }
}
