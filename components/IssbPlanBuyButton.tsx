'use client'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/context/CartContext'
import { getIssbPlan, type PlanCode } from '@/lib/issb/plans'
export default function IssbPlanBuyButton({code}:{code:PlanCode}){
 const router=useRouter(),{addToCart,isInCart}=useCart(),plan=getIssbPlan(code)
 if(!plan)return null
 return <button type="button" className="w-full rounded-xl bg-[#B8212E] hover:bg-[#961a25] text-white py-3 px-4 font-bold text-sm" onClick={()=>{addToCart({id:plan.id,title:plan.title,price:plan.price,author:'Engineer Yasin',category:'ISSB premium',cover_url:'/images/armed-forces-header.jpg'});router.push('/cart')}}>{isInCart(plan.id)?'View cart':'Enroll & submit payment'}</button>
}
