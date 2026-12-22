import {MetadataRoute} from 'next'
import {brand} from '@/lib/data/brand'
export default function robots():MetadataRoute.Robots{
 return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/admin/','/api/','/dashboard','/dashboard/','/account','/account/','/cart','/checkout','/track','/reset-password','/forgot-password']},sitemap:brand.site+'/sitemap.xml'}
}
