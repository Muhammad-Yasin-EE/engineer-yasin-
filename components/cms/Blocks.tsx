import {safeUrl,type Block,type CmsPage} from '@/lib/cms/model'

export function Blocks({blocks,accent}:{blocks:Block[];accent:string}){
  return <div className="space-y-5">{blocks.map(b=>{
    if(b.kind==='heading')return <h2 key={b.id} className="break-words text-2xl font-bold text-slate-900">{b.text}</h2>
    if(b.kind==='text')return <p key={b.id} className="whitespace-pre-wrap break-words leading-relaxed text-slate-700">{b.text}</p>
    if((b.kind==='image'||b.kind==='button')&&!safeUrl(b.url))return <p key={b.id} className="text-sm text-slate-500">Enter a valid image or link URL.</p>
    if(b.kind==='image')return <figure key={b.id} className="overflow-hidden rounded-xl bg-slate-100"><img src={b.url} alt={b.text} loading="lazy" className="max-h-[520px] w-full object-contain"/>{b.text&&<figcaption className="p-3 text-center text-sm text-slate-600">{b.text}</figcaption>}</figure>
    return <a key={b.id} href={b.url} style={{backgroundColor:accent}} className="inline-block max-w-full break-words rounded-xl px-5 py-3 font-bold text-white">{b.text}</a>
  })}</div>
}
export function PageCanvas({page,accent}:{page:CmsPage;accent:string}){
  return <article className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-8">
    <div className="border-b border-slate-200 pb-6">
      <div className="mb-3 h-1 w-12 rounded-full" style={{backgroundColor:accent}}/>
      <h1 className="break-words text-3xl font-black text-slate-900">{page.title||'Untitled page'}</h1>
      {page.description&&<p className="mt-3 break-words text-slate-600">{page.description}</p>}
    </div>
    <Blocks blocks={page.blocks} accent={accent}/>
  </article>
}
