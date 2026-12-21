'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { GraduationCap, Mail, Phone, MessageCircle } from 'lucide-react'
import NewsletterWidget from './NewsletterWidget'
import {useSiteCms} from './cms/SiteCmsProvider'

export default function Footer() {
  const cms=useSiteCms()
  const supabase = createClient()
  const [customPages, setCustomPages] = useState<any[]>([])

  useEffect(() => {
    const fetchCustomPages = async () => {
      const { data } = await supabase
        .from('custom_pages')
        .select('slug, title')
        .order('title', { ascending: true })
      if (data) {
        setCustomPages(data)
      }
    }
    fetchCustomPages()
  }, [])

  return (
    <footer className="bg-[#f8fafc] border-t border-gray-200 text-gray-500 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-gray-255 bg-white">
                <img src={cms?.logo||"/logo.jpg"} alt={`${cms?.brandName||"Engineer Yasin"} logo`} className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-lg tracking-tight text-gray-800">
                {cms?.brandName||"Engineer Yasin"}
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">
              {cms?.footerText ?? "Explore independent academic resources, scholarships, and preparation information."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4">Explore Portal</h3>
            <ul className="space-y-2 text-sm font-semibold">
              <li>
                <Link href="/army" className="hover:text-[#B8212E] transition-colors">
                  Join Pak Army
                </Link>
              </li>
              <li>
                <Link href="/navy" className="hover:text-[#B8212E] transition-colors">
                  Join Pak Navy
                </Link>
              </li>
              <li>
                <Link href="/paf" className="hover:text-[#B8212E] transition-colors">
                  Join Pak Air Force
                </Link>
              </li>
              <li>
                <Link href="/issb" className="hover:text-[#B8212E] transition-colors">
                  ISSB Preparation
                </Link>
              </li>
              <li>
                <Link href="/scholarships" className="hover:text-[#B8212E] transition-colors">
                  Scholarships
                </Link>
              </li>
              <li>
                <Link href="/ebooks" className="hover:text-[#B8212E] transition-colors">
                  E-Books
                </Link>
              </li>
              <li>
                <Link href="/quizzes" className="hover:text-[#B8212E] transition-colors">
                  Mock Quizzes
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest">Portal Support</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              We verify custom checkout claims (JazzCash, EasyPaisa, NayaPay, SadaPay, and ABL Bank) within 1-12 hours.
            </p>
            <div className="space-y-2.5 text-xs text-gray-500 font-semibold">
              <a href="mailto:yasinofficial03116826552@gmail.com" className="flex items-center gap-2 hover:text-[#B8212E] transition-colors">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="truncate">yasinofficial03116826552@gmail.com</span>
              </a>
              <a href="https://wa.me/923116826552" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-600 transition-colors">
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>WhatsApp: +92 311 6826552</span>
              </a>
              <a href="tel:+923116826552" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>Call: +923116826552</span>
              </a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <NewsletterWidget />
          </div>

        </div>

        {/* Dynamic bottom links */}
        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>&copy; {new Date().getFullYear()} {cms?.brandName||"Engineer Yasin"}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {cms && cms.pages.length>0 && <Link href="/learn" className="font-bold hover:underline">{cms.learnLabel}</Link>}
            {customPages.map(page => (
              <Link 
                key={page.slug} 
                href={`/p/${page.slug}`} 
                className="hover:text-[#B8212E] font-bold"
              >
                {page.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
