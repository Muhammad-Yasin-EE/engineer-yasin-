import {MetadataRoute} from 'next'
import {readPublishedCms} from '@/lib/cms/store'
import {defaultSettings} from '@/lib/cms/model'
import {brand} from '@/lib/data/brand'
export const dynamic='force-dynamic'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const cms=await readPublishedCms()||defaultSettings()
 const publicPaths=['/','/admissions','/guides','/about','/scholarships','/scholarship/national','/scholarship/international','/scholarship/intermediate']
 const entries:MetadataRoute.Sitemap=publicPaths.map(path=>({url:brand.site+(path==='/'?'':path)}))
 for(const route of ['learn','ebooks','study-practice'] as const)if(!cms?.seo?.[route]?.noIndex)entries.push({url:brand.site+'/'+route})
 for(const page of cms?.pages??[])if(!page.noIndex)entries.push({url:brand.site+'/learn/'+page.slug})
 return entries
}
