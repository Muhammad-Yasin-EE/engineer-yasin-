import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'
import { CMS_ID, defaultDocument, validateSettings, type CmsDocument } from './model'

export async function readCmsDocument():Promise<CmsDocument>{
  const {data,error}=await createAdminClient().from('site_cms_documents').select('document,version').eq('id',CMS_ID).maybeSingle()
  if(error)throw error
  if(!data)return defaultDocument()
  const d=data.document as CmsDocument
  if(!d||!Number.isInteger(d.version)||d.version!==data.version||!Array.isArray(d.revisions))throw new Error('Invalid saved CMS document')
  return d
}
export async function readPublishedCms(){
  try {const d=await readCmsDocument();return d.published?validateSettings(d.published):null}
  catch {return null}
}
// Single-row compare-and-swap: drafts cannot overwrite a more recent edit from another tab.
export async function writeCmsDocument(previous:number,document:CmsDocument):Promise<boolean>{
  const db=createAdminClient()
  if(previous===0){
    const {error}=await db.from('site_cms_documents').insert({id:CMS_ID,version:document.version,document})
    if(error?.code==='23505')return false
    if(error)throw error
    return true
  }
  const {data,error}=await db.from('site_cms_documents').update({version:document.version,document,updated_at:new Date().toISOString()}).eq('id',CMS_ID).eq('version',previous).select('id').maybeSingle()
  if(error)throw error
  return !!data
}
