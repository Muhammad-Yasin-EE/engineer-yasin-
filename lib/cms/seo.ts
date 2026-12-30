import type {Metadata} from 'next'
import {defaultSeo,type CmsSettings,type SeoRoute} from './model'
import {academicMetadata,academicSearchEntry} from './academicSearch'
export function learningMetadata(settings:CmsSettings|null,route:SeoRoute):Metadata{
  const defaults=defaultSeo()[route]
  const entry=settings?.seo?.[route]||defaults
  // Retain a user's custom metadata and indexing choice; improve only the untouched factory defaults.
  const seo=academicSearchEntry(route,entry,defaults)
  return {...academicMetadata('/'+route,{...seo,brand:settings?.brandName}),...(route==='learn'?{manifest:'/learning-app.webmanifest'}:{})}
}
