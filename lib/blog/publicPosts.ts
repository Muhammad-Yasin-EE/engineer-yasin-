import 'server-only'
import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

export type BlogSummary = { slug: string; title: string; summary: string | null; cover_url: string | null; created_at: string }
export type BlogPost = BlogSummary & { content: string }
const readIndex = unstable_cache(async (): Promise<BlogSummary[]> => {
  const { data, error } = await createAdminClient().from('blog_posts').select('slug,title,summary,cover_url,created_at').order('created_at', { ascending: false })
  if (error) throw error
  return (data || []) as BlogSummary[]
}, ['public-blog-index-v1'], { revalidate: 300 })

export async function getBlogIndex(): Promise<BlogSummary[]> {
  try { return await readIndex() } catch { return [] }
}

export const getBlogPost = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    const { data, error } = await createAdminClient().from('blog_posts').select('slug,title,summary,cover_url,created_at,content').eq('slug', slug).maybeSingle()
    if (error || !data) return null
    return data as BlogPost
  } catch { return null }
})
