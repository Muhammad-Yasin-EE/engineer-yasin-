'use client'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {ArrowDown,ArrowUp,BookOpen,Download,Eye,FileText,History,Save,Trash2} from 'lucide-react'
import type {Block,CmsPage} from '@/lib/cms/model'
import {academicImages,academicLinkOptions,academicSlugs,guideBackup,parseGuideBackup,validateAcademicGuide,type AcademicEditorView} from '@/lib/cms/academicEditor'
import {PageCanvas} from './Blocks'
const field='mt-1 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600'
const btn='inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-blue-600'
const primary=btn+' !border-slate-900 !bg-slate-900 !text-white'
const panel='min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5'
function Field({label,value,change,max,area=false}:{label:string;value:string;change:(v:string)=>void;max:number;area?:boolean}){
 return <label className="block text-sm font-semibold text-slate-700">{label}{area?<textarea className={field} rows={4} maxLength={max} value={value} onChange={e=>change(e.target.value)}/>:<input className={field} maxLength={max} value={value} onChange={e=>change(e.target.value)}/>}<span className="mt-1 block text-right text-xs font-normal text-slate-500">{value.length}/{max}</span></label>
}
export default function AcademicGuideEditor(){
 const [view,setView]=useState<AcademicEditorView|null>(null),[page,setPage]=useState<CmsPage|null>(null),[slug,setSlug]=useState(academicSlugs[0])
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[preview,setPreview]=useState<'desktop'|'mobile'>('desktop'),[pending,setPending]=useState<CmsPage|null>(null)
 const current=view?.guides.find(g=>g.draft.slug===slug)
 const dirty=!!page&&!!current&&JSON.stringify(page)!==JSON.stringify(current.draft)
 const differs=!!page&&!!current&&JSON.stringify(page)!==JSON.stringify(current.published)
 let validated:CmsPage|null=null,validation=''
 if(page)try{validated=validateAcademicGuide(page)}catch(e){validation=e instanceof Error?e.message:'Review guide.'}
 async function load(){
  setBusy(true);setError('');setNotice('');setPending(null)
  try{const r=await fetch('/api/admin/academic-guides',{cache:'no-store'});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not load guides.');setView(d);setPage(d.guides.find((g:AcademicEditorView['guides'][number])=>g.draft.slug===slug)?.draft||null)}
  catch(e){setError(e instanceof Error?e.message:'Could not load guides.')}finally{setBusy(false)}
 }
 useEffect(()=>{void load()},[]) // the selected guide is reset explicitly on each navigation
 useEffect(()=>{if(!dirty)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn)},[dirty])
 function select(next:string){if(busy||next===slug)return;if(dirty&&!confirm('Discard unsaved guide edits?'))return;setSlug(next);setPage(view?.guides.find(g=>g.draft.slug===next)?.draft||null);setPending(null);setNotice('');setError('')}
 function patch(p:Partial<CmsPage>){setPage(old=>old?{...old,...p}:old);setNotice('')}
 function block(i:number,p:Partial<Block>){if(page)patch({blocks:page.blocks.map((b,n)=>i===n?{...b,...p}:b)})}
 function move(i:number,j:number){if(!page||j<0||j>=page.blocks.length)return;const next=[...page.blocks];[next[i],next[j]]=[next[j],next[i]];patch({blocks:next})}
 function add(kind:Block['kind']){
  if(!page||page.blocks.length>=25)return
  patch({blocks:[...page.blocks,{id:crypto.randomUUID(),kind,text:kind==='heading'?'New heading':kind==='button'?'Read academic guides':kind==='image'?'Academic learning illustration':'Write your paragraph.',url:kind==='image'?academicImages[0]:kind==='button'?'/guides':''}]})
 }
 async function save(action:'save'|'publish'){
  if(!validated||!view||busy||validated.slug!==slug)return
  if(action==='publish'&&!confirm('Publish only this academic guide? Other CMS drafts will stay unchanged.'))return
  setBusy(true);setError('');setNotice('');setPending(null)
  try{const r=await fetch('/api/admin/academic-guides',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,version:view.version,guide:validated})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not save guide.');setView(d);setPage(d.guides.find((g:AcademicEditorView['guides'][number])=>g.draft.slug===slug)?.draft||null);setNotice(action==='publish'?'Guide published. Other CMS drafts were not published.':'Guide draft saved. The public guide has not changed.');if(action==='publish')window.dispatchEvent(new Event('cms-published'))}
  catch(e){setError(e instanceof Error?e.message:'Could not save guide.')}finally{setBusy(false)}
 }
 function exportFile(){if(!validated)return;const url=URL.createObjectURL(new Blob([guideBackup(validated)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=slug+'-guide-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice('Guide backup downloaded. It contains this guide only.')}
 async function loadBackup(file:File){if(!page)return;setPending(null);setError('');try{if(file.size>400000)throw new Error('Backup is too large.');setPending(parseGuideBackup(await file.text(),page.slug,page.id))}catch(e){setError(e instanceof Error?e.message:'Invalid backup.')}}
 function restoreLocal(snapshot:CmsPage){try{if(!page||snapshot.slug!==slug||snapshot.id!==page.id)throw new Error('This backup belongs to another guide.');setPending(validateAcademicGuide(snapshot));setError('')}catch(e){setError(e instanceof Error?e.message:'Invalid backup.')}}
 return <main className="mx-auto max-w-[1450px] space-y-5 px-4 py-6 sm:px-6">
  <header className="flex flex-wrap items-start justify-between gap-3"><div><Link href="/admin/cms" className="text-sm font-semibold text-slate-600 underline">← Website editor</Link><h1 className="mt-2 text-2xl font-black sm:text-3xl">Academic guide editor</h1><p className="mt-1 text-sm text-slate-600">Edit one general academic guide at a time. Other website sections are not changed.</p></div><div className="flex flex-wrap gap-2"><button className={btn} disabled={busy||!validated||!dirty} onClick={()=>void save('save')}><Save size={16}/>Save draft</button><button className={primary} disabled={busy||!validated||!view?.canPublish||!differs} onClick={()=>void save('publish')}>Publish this guide</button></div></header>
  {error&&<div role="alert" className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{error}<button className={btn} disabled={busy} onClick={()=>{if(!dirty||confirm('Discard unsaved edits and reload?'))void load()}}>Reload</button></div>}
  {notice&&<p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p>}
  {!page||!view?<div className={panel}>{busy?'Loading academic guides…':'Academic guides unavailable.'}</div>:<>
   <nav aria-label="Academic guides" className="grid gap-2 sm:grid-cols-3">{view.guides.map(g=><button key={g.draft.slug} type="button" disabled={busy} aria-pressed={slug===g.draft.slug} onClick={()=>select(g.draft.slug)} className={panel+' flex items-start gap-3 text-left '+(slug===g.draft.slug?'!border-blue-600 ring-1 ring-blue-600':'')}><BookOpen size={20} className="mt-1 shrink-0"/><span className="min-w-0 break-words font-bold">{g.draft.title}<span className="mt-1 block text-xs font-normal text-slate-500">{g.customPublished?'Published custom guide':'Starter guide'}</span></span></button>)}</nav>
   <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600"><span role="status">{busy?'Working…':dirty?'Unsaved edits':differs?'Saved draft differs from public guide':'Guide matches public version'} · CMS version {view.version}</span><Link target="_blank" rel="noopener noreferrer" className={btn} href={'/learn/'+slug}><Eye size={16}/>Open public guide</Link></div>
   {!view.canPublish&&<p className="text-sm text-amber-900">No published CMS is configured. Draft saving is available; publication is disabled to avoid changing unrelated content.</p>}
   <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <fieldset disabled={busy} className={panel+' space-y-4'}><legend className="sr-only">Guide content</legend><h2 className="flex items-center gap-2 text-lg font-bold"><FileText size={18}/>Guide content</h2>
     <Field label="Title" value={page.title} change={title=>patch({title})} max={140}/><Field label="Summary" value={page.description} change={description=>patch({description})} area max={300}/><Field label="Search result title (optional)" value={page.seoTitle||''} change={seoTitle=>patch({seoTitle})} max={100}/><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!page.noIndex} onChange={e=>patch({noIndex:e.target.checked})}/>Request search engines not to index this guide</label>
     <div className="flex flex-wrap gap-2"><h3 className="basis-full font-bold">Content blocks</h3>{(['heading','text','image','button'] as const).map(kind=><button key={kind} disabled={page.blocks.length>=25} className={btn} onClick={()=>add(kind)}>+ {kind==='text'?'Paragraph':kind==='button'?'Link':kind[0].toUpperCase()+kind.slice(1)}</button>)}</div>
     {page.blocks.map((b,i)=><section key={b.id} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-sm capitalize">{b.kind==='text'?'Paragraph':b.kind}</strong><div className="flex gap-1"><button className={btn} disabled={i===0} aria-label={'Move block '+(i+1)+' up'} onClick={()=>move(i,i-1)}><ArrowUp size={16}/></button><button className={btn} disabled={i===page.blocks.length-1} aria-label={'Move block '+(i+1)+' down'} onClick={()=>move(i,i+1)}><ArrowDown size={16}/></button><button className={btn} aria-label={'Remove block '+(i+1)} onClick={()=>patch({blocks:page.blocks.filter((_,j)=>i!==j)})}><Trash2 size={16}/></button></div></div><Field label={b.kind==='image'?'Image description':b.kind==='button'?'Link label':'Content'} value={b.text} change={text=>block(i,{text})} area={b.kind==='text'} max={b.kind==='text'?6000:2000}/>
     {b.kind==='image'&&<label className="block text-sm font-semibold">Academic media<select value={b.url} onChange={e=>block(i,{url:e.target.value})} className={field}>{!academicImages.includes(b.url)&&<option value={b.url}>Choose an approved image</option>}{academicImages.map(url=><option key={url} value={url}>{url.split('/').pop()}</option>)}</select>{academicImages.includes(b.url)&&<img className="mt-2 h-28 rounded-lg object-cover" src={b.url} alt={b.text}/>}</label>}
     {b.kind==='button'&&<label className="block text-sm font-semibold">Academic destination<select className={field} value={b.url} onChange={e=>block(i,{url:e.target.value})}>{!academicLinkOptions.includes(b.url)&&<option value={b.url}>Choose an academic destination</option>}{academicLinkOptions.map(url=><option key={url}>{url}</option>)}</select></label>}</section>)}
     {validation&&<p role="alert" className="text-sm font-semibold text-rose-800">{validation}</p>}
    </fieldset>
    <div className="min-w-0 space-y-4 lg:sticky lg:top-20">
     <section className={panel+' space-y-4'}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold">Draft preview</h2><div className="flex gap-1">{(['desktop','mobile'] as const).map(mode=><button key={mode} className={btn} aria-pressed={preview===mode} onClick={()=>setPreview(mode)}>{mode}</button>)}</div></div>{validated?<div className={'mx-auto overflow-hidden rounded-xl border border-slate-200 '+(preview==='mobile'?'max-w-[390px]':'w-full')}><PageCanvas page={validated} accent="#334155"/></div>:<p className="text-sm text-slate-600">Complete the required fields to preview the guide.</p>}<p className="text-xs text-slate-500">Preview uses a neutral accent; the public page retains the site's existing theme.</p></section>
     <section className={panel+' space-y-3'}><h2 className="flex items-center gap-2 font-bold"><History size={18}/>Guide backups</h2><p className="text-sm text-slate-600">Only this guide is included. No account records, database dump, or other CMS data.</p><div className="flex flex-wrap gap-2"><button className={btn} disabled={busy||!validated} onClick={exportFile}><Download size={16}/>Download JSON</button><label className={btn}>Import JSON<input type="file" aria-label="Import guide backup" accept=".json,application/json" disabled={busy} className="max-w-[190px] text-xs" onChange={e=>{const file=e.target.files?.[0];if(file)void loadBackup(file);e.currentTarget.value=''}}/></label></div><button disabled={busy} className={btn} onClick={()=>restoreLocal(current!.published)}>Load public version into editor</button>{current?.backups.map(b=><div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-sm" key={b.version}><span>Saved draft v{b.version} · {new Date(b.at).toLocaleDateString()}</span><button disabled={busy} className={btn} onClick={()=>restoreLocal(b.page)}>Review</button></div>)}
     {pending&&pending.slug===slug&&pending.id===page.id&&<div className="space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm"><strong>Restore preview</strong><p className="break-words">{pending.title} · {pending.blocks.length} blocks</p><p>Loading replaces unsaved editor content only. Save draft or publish separately.</p><div className="flex flex-wrap gap-2"><button className={primary} disabled={busy} onClick={()=>{setPage(pending);setPending(null);setNotice('Backup loaded into editor. Nothing has been saved or published.')}}>Load into editor</button><button className={btn} onClick={()=>setPending(null)}>Cancel</button></div></div>}</section>
    </div>
   </div>
  </>}
 </main>
}
