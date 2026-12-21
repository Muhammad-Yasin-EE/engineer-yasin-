'use client'

import Link from 'next/link'
import {useCart, type CartItem} from '@/lib/context/CartContext'
import {ShoppingCart, Download} from 'lucide-react'

export default function ItemActions({item,free,owned}: {item:CartItem;free:boolean;owned:boolean}){
  const {addToCart,isInCart}=useCart()
  if(free||owned) return <a className="inline-flex items-center gap-2 p-4 rounded-xl bg-[#B8212E] text-white font-bold" href={`/api/download?itemId=${encodeURIComponent(item.id)}`}><Download size={18}/> Access resource</a>
  return <div className="flex flex-wrap gap-3">
    <button type="button" onClick={()=>addToCart(item)} disabled={isInCart(item.id)} className="inline-flex rounded-xl bg-[#B8212E] text-white p-4 font-bold items-center gap-2 disabled:opacity-60"><ShoppingCart size={18}/>{isInCart(item.id)?'Added to cart':'Add to cart'}</button>
    <Link href="/cart" className="border border-slate-300 rounded-xl p-4 font-bold text-slate-700">View cart</Link>
  </div>
}
