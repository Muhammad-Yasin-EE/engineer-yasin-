import Link from 'next/link'
import {notFound} from 'next/navigation'
import {createClient} from '@/lib/supabase/server'
import {UUID_PATTERN} from '@/lib/data/practiceQuiz'
import {ArrowLeft,BookOpen} from 'lucide-react'
import ItemActions from './ItemActions'

export default async function ItemPage({params}: {params:Promise<{id:string}>}){
  const {id}=await params
  if(!UUID_PATTERN.test(id)) notFound()
  const supabase=await createClient()
  const {data:item,error}=await supabase.from('items').select('id,title,author,category,description,type,price,cover_url,resource_type').eq('id',id).maybeSingle()
  if(error||!item) notFound()
  const {data:{user}}=await supabase.auth.getUser()
  let owned=false
  if(user){
    const {data}=await supabase.from('purchases').select('id').eq('user_id',user.id).eq('item_id',id).maybeSingle()
    owned=!!data
  }
  return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <Link href="/ebooks" className="inline-flex items-center gap-2 text-sm text-slate-600 font-semibold"><ArrowLeft size={16}/> Back to resources</Link>
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 grid md:grid-cols-[240px_1fr] gap-8 shadow-sm">
      <div className="aspect-[3/4] max-w-[240px] w-full bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center">
        {item.cover_url?<img src={item.cover_url} alt={item.title} className="w-full h-full object-contain"/>:<BookOpen size={64} className="text-[#B8212E]"/>}
      </div>
      <div className="space-y-5 min-w-0">
        <p className="text-sm text-slate-500 font-semibold">{item.category}</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A192F]">{item.title}</h1>
        <p className="text-slate-600">{item.author}</p>
        <p className="text-xl font-bold text-[#B8212E]">{item.type==='free'?'Free':`PKR ${Number(item.price).toLocaleString('en-PK')}`}</p>
        {item.description&&<p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{item.description}</p>}
        <ItemActions item={{id,title:item.title,author:item.author,category:item.category,price:Number(item.price)||0,cover_url:item.cover_url||'/logo.jpg'}} free={item.type==='free'} owned={owned}/>
      </div>
    </div>
  </main>
}
