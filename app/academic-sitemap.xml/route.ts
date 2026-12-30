import {readPublishedCms} from '@/lib/cms/store'
import {starterGuides} from '@/lib/data/basicGuides'
import {academicSitemapPaths,academicSitemapXml} from '@/lib/cms/academicSearch'

export const dynamic='force-dynamic'
export async function GET(){
  const settings=await readPublishedCms()
  return new Response(academicSitemapXml(academicSitemapPaths(settings,starterGuides)),{
    headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=0, s-maxage=60'},
  })
}
