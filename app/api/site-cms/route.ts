import { NextResponse } from 'next/server'
import { readPublishedCms } from '@/lib/cms/store'
export const dynamic='force-dynamic'
export async function GET(){return NextResponse.json({published:await readPublishedCms()},{headers:{'Cache-Control':'no-store'}})}
