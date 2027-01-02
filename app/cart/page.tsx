'use client'

import React from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { ShoppingCart, Trash2, ArrowRight, ShieldCheck } from 'lucide-react'

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart()
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex flex-col bg-slate-50 w-full">
      <div className="border-b border-slate-200 pb-6 mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-[#0A192F] tracking-tight flex items-center gap-3">
          <ShoppingCart className="w-7 h-7 text-[#B8212E]" />
          Preparation Cart
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review your selected premium Armed Forces mock tests and ISSB preparation passes.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-slate-200 bg-white">
          <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mb-6">
            <ShoppingCart className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#0A192F]">Your Cart is Empty</h3>
          <p className="text-sm text-slate-500 max-w-sm mt-1">
            Browse our Armed Forces mock tests or ISSB coaching plans to add them here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/quizzes"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold bg-[#B8212E] hover:bg-[#961A25] text-white shadow-sm"
            >
              Browse Mock Tests
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold border border-[#0A192F] text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition-colors"
            >
              View Plans
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-5 bg-white border border-slate-200 rounded-2xl gap-4 shadow-sm"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#B8212E] bg-rose-50 px-2 py-0.5 rounded-full mb-1">
                    {item.category || 'Armed Forces Test'}
                  </span>
                  <h3 className="font-bold text-[#0A192F] truncate">{item.title}</h3>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-black text-[#0A192F] tabular-nums">
                    PKR {Number(item.price).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                    className="p-2 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-slate-500 hover:text-rose-600"
            >
              Clear cart
            </button>
          </div>

          <aside className="lg:col-span-4 rounded-2xl bg-[#0A192F] text-white p-6 space-y-5 shadow-lg">
            <h2 className="text-lg font-black">Order Summary</h2>
            <div className="flex items-center justify-between border-y border-white/15 py-4">
              <span className="text-sm text-slate-300">Total ({cart.length} item{cart.length === 1 ? '' : 's'})</span>
              <span className="text-2xl font-black text-[#D4AF37] tabular-nums">
                PKR {subtotal.toLocaleString()}
              </span>
            </div>
            <Link
              href="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#B8212E] hover:bg-[#961A25] px-5 py-3.5 text-sm font-bold text-white transition-colors"
            >
              Proceed to Payment <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="flex items-start gap-2 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              Manual transfer verified by Admin — unlocks purchased digital access immediately after approval.
            </p>
          </aside>
        </div>
      )}
    </div>
  )
}
