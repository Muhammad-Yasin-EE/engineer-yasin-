import type {Metadata} from 'next'
import {defaultSeo,type CmsSettings,type SeoRoute} from './model'
export function learningMetadata(settings:CmsSettings|null,route:SeoRoute):Metadata{
  const seo=settings?.seo?.[route]||defaultSeo()[route]
  const url='/'+route
  const brand=settings?.brandName||'Engineer Yasin'
  return {title:seo.title,description:seo.description,alternates:{canonical:url},robots:{index:!seo.noIndex,follow:!seo.noIndex},openGraph:{title:seo.title,description:seo.description,url,siteName:brand,type:'website'},twitter:{card:'summary',title:seo.title,description:seo.description},...(route==='learn'?{manifest:'/learning-app.webmanifest'}:{})}
}
