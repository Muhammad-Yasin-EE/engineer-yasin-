'use client'
import { getIssbPlan } from '@/lib/issb/plans'

import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import {
  ShieldCheck,
  ShieldAlert,
  Layers,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Upload,
  ExternalLink,
  RefreshCw,
  FileText,
  Users,
  Award,
  MessageSquare,
  ClipboardList,
  Download,
} from 'lucide-react'
import UserEvaluationsPanel from '@/components/admin/UserEvaluationsPanel'
import OrderStatusBadge from '@/components/OrderStatusBadge'

const FORCES_QUIZ_CATEGORIES = [
  'PMA Long Course',
  'Pakistan Army',
  'Pakistan Navy',
  'Pakistan Air Force (PAF)',
  'Verbal Intelligence',
  'Non-Verbal Intelligence',
  'Army Academic',
  'Navy Academic',
  'PAF Academic',
  'ISSB',
  'AFNS',
  'TCC',
  'General Knowledge',
]

type AdminTab = 'orders' | 'quiz' | 'users' | 'chat' | 'blog' | 'pages' | 'subscribers'

export default function AdminDashboard() {
  const supabase = createClient()

  const [activeTab, setActiveTab] = useState<AdminTab>('orders')
  useEffect(() => {
    const section = new URLSearchParams(window.location.search).get('section')
    if (
      section === 'quiz' ||
      section === 'users' ||
      section === 'chat' ||
      section === 'blog' ||
      section === 'pages' ||
      section === 'subscribers'
    ) {
      setActiveTab(section)
    }
  }, [])

  const [orders, setOrders] = useState<any[]>([])
  const [customPages, setCustomPages] = useState<any[]>([])
  const [quizzes, setQuizzes] = useState<any[]>([])
  const [blogPosts, setBlogPosts] = useState<any[]>([])
  const [subscribers, setSubscribers] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])

  const [loadingOrders, setLoadingOrders] = useState(false)
  const [loadingPages, setLoadingPages] = useState(false)
  const [loadingQuizzes, setLoadingQuizzes] = useState(false)
  const [loadingBlog, setLoadingBlog] = useState(false)
  const [loadingSubscribers, setLoadingSubscribers] = useState(false)
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  // Quiz & Questions states
  const [quizTitle, setQuizTitle] = useState('')
  const [quizDescription, setQuizDescription] = useState('')
  const [quizCategory, setQuizCategory] = useState('PMA Long Course')
  const [quizPaid, setQuizPaid] = useState(false)
  const [quizPrice, setQuizPrice] = useState('0')
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null)
  const [quizFormError, setQuizFormError] = useState<string | null>(null)
  const [quizSubmitting, setQuizSubmitting] = useState(false)
  const [showQuizModal, setShowQuizModal] = useState(false)
  const [showBulkQuizModal, setShowBulkQuizModal] = useState(false)
  const [bulkQuizFile, setBulkQuizFile] = useState<File | null>(null)
  const [bulkQuizUploading, setBulkQuizUploading] = useState(false)

  const [showQuestionModal, setShowQuestionModal] = useState(false)
  const [questionText, setQuestionText] = useState('')
  const [opt1, setOpt1] = useState('')
  const [opt2, setOpt2] = useState('')
  const [opt3, setOpt3] = useState('')
  const [opt4, setOpt4] = useState('')
  const [correctIdx, setCorrectIdx] = useState(0)
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null)
  const [questionFormError, setQuestionFormError] = useState<string | null>(null)
  const [questionSubmitting, setQuestionSubmitting] = useState(false)

  // Blog posts states
  const [blogTitle, setBlogTitle] = useState('')
  const [blogSlug, setBlogSlug] = useState('')
  const [blogSummary, setBlogSummary] = useState('')
  const [blogContent, setBlogContent] = useState('')
  const [blogCoverUrl, setBlogCoverUrl] = useState('')
  const [editingBlogPostId, setEditingBlogPostId] = useState<string | null>(null)
  const [blogFormError, setBlogFormError] = useState<string | null>(null)
  const [blogSubmitting, setBlogSubmitting] = useState(false)
  const [showBlogModal, setShowBlogModal] = useState(false)

  // Evaluations modal
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [showEvaluationsPanel, setShowEvaluationsPanel] = useState(false)

  // Chat states
  const [chatSessions, setChatSessions] = useState<any[]>([])
  const [selectedChatSessionId, setSelectedChatSessionId] = useState<string | null>(null)
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [adminReply, setAdminReply] = useState('')
  const [totalUnreadChats, setTotalUnreadChats] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Custom Pages states
  const [showPageModal, setShowPageModal] = useState(false)
  const [editingPageId, setEditingPageId] = useState<string | null>(null)
  const [pageTitle, setPageTitle] = useState('')
  const [pageSlug, setPageSlug] = useState('')
  const [pageContent, setPageContent] = useState('')
  const [pageFormError, setPageFormError] = useState<string | null>(null)
  const [pageSubmitting, setPageSubmitting] = useState(false)

  // Rejection dialog
  const [rejectionOrderId, setRejectionOrderId] = useState<string | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  const fetchOrders = async () => {
    setLoadingOrders(true)
    try {
      const { data: rawData, error } = await supabase
        .from('orders')
        .select('*, profiles(email, name), order_items(*)')
        .order('created_at', { ascending: false })
      if (error) throw error
      let orderData = rawData || []
      if (orderData.length > 0) {
        const itemIds = orderData.flatMap((o) => o.order_items?.map((oi: any) => oi.item_id) || [])
        if (itemIds.length > 0) {
          const { data: quizItems } = await supabase.from('quizzes').select('id, title').in('id', itemIds)
          const titleMap: Record<string, string> = {}
          quizItems?.forEach((i: any) => (titleMap[i.id] = i.title))
          orderData = orderData.map((o) => ({
            ...o,
            order_items: o.order_items?.map((oi: any) => ({
              ...oi,
              items: { title: getIssbPlan(oi.item_id)?.title || titleMap[oi.item_id] || 'Mock Test / ISSB Pass' },
            })),
          }))
        }
      }
      setOrders(orderData)
    } catch (err) {
      console.error('Fetch Orders Error:', err)
    } finally {
      setLoadingOrders(false)
    }
  }

  const fetchUsers = async () => {
    setLoadingUsers(true)
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setUsers(data || [])
    } catch (err) {
      console.error('Fetch Users Error:', err)
    } finally {
      setLoadingUsers(false)
    }
  }

  const fetchCustomPages = async () => {
    setLoadingPages(true)
    try {
      const { data, error } = await supabase
        .from('custom_pages')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setCustomPages(data || [])
    } catch (err) {
      console.error('Fetch Pages Error:', err)
    } finally {
      setLoadingPages(false)
    }
  }

  const fetchBlogPosts = async () => {
    setLoadingBlog(true)
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setBlogPosts(data || [])
    } catch (err) {
      console.error('Fetch Blog Error:', err)
    } finally {
      setLoadingBlog(false)
    }
  }

  const fetchSubscribers = async () => {
    setLoadingSubscribers(true)
    try {
      const { data, error } = await supabase
        .from('newsletter_subscribers')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setSubscribers(data || [])
    } catch (err) {
      console.error('Fetch Subscribers Error:', err)
    } finally {
      setLoadingSubscribers(false)
    }
  }

  const fetchQuizzes = async () => {
    setLoadingQuizzes(true)
    try {
      const { data, error } = await supabase
        .from('quizzes')
        .select('*, quiz_questions(id, question_text, options, correct_option_index)')
        .order('created_at', { ascending: false })
      if (error) throw error
      setQuizzes(data || [])
    } catch (err) {
      console.error('Fetch Quizzes Error:', err)
    } finally {
      setLoadingQuizzes(false)
    }
  }

  useEffect(() => {
    Promise.all([
      fetchOrders(),
      fetchCustomPages(),
      fetchBlogPosts(),
      fetchSubscribers(),
      fetchQuizzes(),
      fetchUsers(),
    ])

    const fetchChatSessions = async () => {
      const { data } = await supabase
        .from('chat_sessions')
        .select('*')
        .order('updated_at', { ascending: false })
      if (data) {
        setChatSessions(data)
        setTotalUnreadChats(data.reduce((sum, s) => sum + (s.unread_admin_count || 0), 0))
      }
    }
    fetchChatSessions()

    const channel = supabase
      .channel('admin_chat_sessions')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_sessions' }, fetchChatSessions)
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    if (!selectedChatSessionId) return
    const fetchMessages = async () => {
      const { data } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('session_id', selectedChatSessionId)
        .order('created_at', { ascending: true })
      if (data) setChatMessages(data)
      await supabase.from('chat_sessions').update({ unread_admin_count: 0 }).eq('id', selectedChatSessionId)
    }
    fetchMessages()

    const channel = supabase
      .channel(`admin_chat_${selectedChatSessionId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `session_id=eq.${selectedChatSessionId}` },
        (payload) => {
          setChatMessages((prev) => (prev.find((m) => m.id === payload.new.id) ? prev : [...prev, payload.new]))
          if (payload.new.sender_role === 'user') {
            supabase.from('chat_sessions').update({ unread_admin_count: 0 }).eq('id', selectedChatSessionId)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [selectedChatSessionId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, activeTab])

  const handleGrantPremium = async (userId: string, duration: 'weekly' | 'monthly' | 'free') => {
    let newExpiry: string | null = null
    let newCredits = 5
    if (duration !== 'free') {
      const expiry = new Date()
      expiry.setDate(expiry.getDate() + (duration === 'weekly' ? 7 : 30))
      newExpiry = expiry.toISOString()
      newCredits = 999
    }
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ premium_plan: duration, premium_expiry: newExpiry, ai_credits: newCredits })
        .eq('id', userId)
      if (error) throw error
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, premium_plan: duration, premium_expiry: newExpiry, ai_credits: newCredits } : u
        )
      )
    } catch (err: any) {
      alert('Failed to update plan: ' + err.message)
    }
  }

  const handleExportUsers = () => {
    if (!users.length) return alert('No candidates to export')
    const headers = ['ID', 'Email', 'Name', 'Role', 'AI Credits', 'Plan', 'Expiry']
    const rows = users.map((u) =>
      [
        u.id,
        u.email || '',
        `"${(u.name || u.full_name || '').replace(/"/g, '""')}"`,
        u.is_admin ? 'Admin' : 'Candidate',
        u.ai_credits ?? 0,
        u.premium_plan || 'free',
        u.premium_expiry || '',
      ].join(',')
    )
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `candidates_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleVerifyOrder = async (orderId: string) => {
    if (!confirm('Confirm only after matching the actual bank/wallet credit, reference and total. This immediately unlocks purchased access.')) return
    setActionLoading(orderId)
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, action: 'verify' }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'verified' } : o)))
    } catch (err: any) {
      alert(`Verification failed: ${err.message}`)
    } finally {
      setActionLoading(null)
    }
  }

  const handleRejectOrder = async () => {
    if (!rejectionOrderId) return
    setActionLoading(rejectionOrderId)
    const id = rejectionOrderId
    setRejectionOrderId(null)
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: id,
          action: 'reject',
          rejectionReason: rejectionReason.trim() || undefined,
        }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'rejected' } : o)))
    } catch (err: any) {
      alert(`Rejection failed: ${err.message}`)
    } finally {
      setActionLoading(null)
    }
  }

  const handleRevokeIssbOrder=async(orderId:string)=>{
    if(!confirm('Revoke ISSB digital access for this order? This does not refund the payment.'))return
    setActionLoading(orderId)
    try{const r=await fetch('/api/admin/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId,action:'revoke_issb'})});const d=await r.json();if(!r.ok)throw new Error(d.error);alert(d.message)}catch(e:any){alert(e.message)}finally{setActionLoading(null)}
  }
  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm('Permanently delete this order?')) return
    setActionLoading(orderId)
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, action: 'delete' }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setOrders((prev) => prev.filter((o) => o.id !== orderId))
    } catch (err: any) {
      alert(`Delete failed: ${err.message}`)
    } finally {
      setActionLoading(null)
    }
  }

  const handleSaveQuiz = async (e: React.FormEvent) => {
    e.preventDefault()
    setQuizFormError(null)
    if (!quizTitle.trim() || !quizDescription.trim() || !quizCategory.trim()) {
      setQuizFormError('Please fill out Quiz Title, Category, and Description.')
      return
    }
    if (quizPaid && (!Number.isFinite(Number(quizPrice)) || Number(quizPrice) <= 0)) {
      setQuizFormError('Enter a valid PKR price for paid mock tests.')
      return
    }
    setQuizSubmitting(true)
    try {
      const quizData = {
        title: quizTitle.trim(),
        description: quizDescription.trim(),
        category: quizCategory.trim(),
        is_paid: quizPaid,
        price: quizPaid ? Number(quizPrice) : 0,
      }
      if (editingQuizId) {
        const { error } = await supabase.from('quizzes').update(quizData).eq('id', editingQuizId)
        if (error) throw error
        setQuizzes((prev) => prev.map((q) => (q.id === editingQuizId ? { ...q, ...quizData } : q)))
      } else {
        const { data, error } = await supabase.from('quizzes').insert(quizData).select()
        if (error) throw error
        if (data?.[0]) {
          await supabase.from('notifications').insert({
            title: `New ${quizCategory} Test Available!`,
            message: `Attempt "${quizTitle}" now.`,
            link: `/prep/quiz/${data[0].id}`,
          })
        }
        fetchQuizzes()
      }
      setShowQuizModal(false)
      setEditingQuizId(null)
      setQuizTitle('')
      setQuizDescription('')
      setQuizCategory('PMA Long Course')
      setQuizPaid(false)
      setQuizPrice('0')
    } catch (err: any) {
      setQuizFormError(err.message || 'Failed to save quiz.')
    } finally {
      setQuizSubmitting(false)
    }
  }

  const handleBulkUploadQuiz = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!bulkQuizFile) return setQuizFormError('Select a JSON file first.')
    setBulkQuizUploading(true)
    setQuizFormError(null)
    try {
      const payload = JSON.parse(await bulkQuizFile.text())
      const res = await fetch('/api/admin/quizzes/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      fetchQuizzes()
      setShowBulkQuizModal(false)
      setBulkQuizFile(null)
      alert(`Imported quiz with ${data.questionsCount} questions.`)
    } catch (err: any) {
      setQuizFormError('Bulk import failed: ' + err.message)
    } finally {
      setBulkQuizUploading(false)
    }
  }

  const handleDeleteQuiz = async (id: string) => {
    if (!confirm('Delete this quiz and all its questions?')) return
    const { error } = await supabase.from('quizzes').delete().eq('id', id)
    if (error) return alert(error.message)
    setQuizzes((prev) => prev.filter((q) => q.id !== id))
  }

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault()
    setQuestionFormError(null)
    if (!questionText.trim() || !opt1.trim() || !opt2.trim() || !opt3.trim() || !opt4.trim() || !selectedQuizId) {
      return setQuestionFormError('Fill out the question and all 4 options.')
    }
    setQuestionSubmitting(true)
    try {
      const { error } = await supabase.from('quiz_questions').insert({
        quiz_id: selectedQuizId,
        question_text: questionText.trim(),
        options: [opt1.trim(), opt2.trim(), opt3.trim(), opt4.trim()],
        correct_option_index: correctIdx,
      })
      if (error) throw error
      fetchQuizzes()
      setShowQuestionModal(false)
      setQuestionText('')
      setOpt1('')
      setOpt2('')
      setOpt3('')
      setOpt4('')
      setCorrectIdx(0)
    } catch (err: any) {
      setQuestionFormError(err.message || 'Failed to add question.')
    } finally {
      setQuestionSubmitting(false)
    }
  }

  const handleDeleteQuestion = async (qId: string) => {
    if (!confirm('Delete this MCQ?')) return
    const { error } = await supabase.from('quiz_questions').delete().eq('id', qId)
    if (error) return alert(error.message)
    fetchQuizzes()
  }

  const handleAdminSendReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!adminReply.trim() || !selectedChatSessionId) return
    const text = adminReply.trim()
    setAdminReply('')
    const tempId = crypto.randomUUID()
    setChatMessages((prev) => [
      ...prev,
      { id: tempId, session_id: selectedChatSessionId, sender_role: 'admin', message: text, created_at: new Date().toISOString() },
    ])
    await supabase.from('chat_messages').insert({ id: tempId, session_id: selectedChatSessionId, sender_role: 'admin', message: text })
    const { data } = await supabase.from('chat_sessions').select('unread_user_count').eq('id', selectedChatSessionId).single()
    await supabase
      .from('chat_sessions')
      .update({ last_message: text, unread_user_count: (data?.unread_user_count || 0) + 1, updated_at: new Date().toISOString() })
      .eq('id', selectedChatSessionId)
  }

  const handleSaveBlogPost = async (e: React.FormEvent) => {
    e.preventDefault()
    setBlogFormError(null)
    if (!blogTitle.trim() || !blogSlug.trim() || !blogSummary.trim() || !blogContent.trim()) {
      return setBlogFormError('Fill out Title, Slug, Summary, and Content.')
    }
    setBlogSubmitting(true)
    try {
      const postData = {
        title: blogTitle.trim(),
        slug: blogSlug.trim().toLowerCase().replace(/\s+/g, '-'),
        summary: blogSummary.trim(),
        content: blogContent.trim(),
        cover_url: blogCoverUrl.trim() || null,
        updated_at: new Date().toISOString(),
      }
      if (editingBlogPostId) {
        const { error } = await supabase.from('blog_posts').update(postData).eq('id', editingBlogPostId)
        if (error) throw error
        setBlogPosts((prev) => prev.map((p) => (p.id === editingBlogPostId ? { ...p, ...postData } : p)))
      } else {
        const { error } = await supabase.from('blog_posts').insert(postData)
        if (error) throw error
        fetchBlogPosts()
      }
      setShowBlogModal(false)
    } catch (err: any) {
      setBlogFormError(err.message || 'Failed to save post.')
    } finally {
      setBlogSubmitting(false)
    }
  }

  const handleDeleteBlogPost = async (id: string) => {
    if (!confirm('Delete this post?')) return
    const { error } = await supabase.from('blog_posts').delete().eq('id', id)
    if (error) return alert(error.message)
    setBlogPosts((prev) => prev.filter((p) => p.id !== id))
  }

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault()
    setPageFormError(null)
    const cleanSlug = pageSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '')
    if (!pageTitle.trim() || !cleanSlug || !pageContent.trim()) {
      return setPageFormError('All fields are required.')
    }
    setPageSubmitting(true)
    try {
      const pageData = { title: pageTitle.trim(), slug: cleanSlug, content: pageContent.trim() }
      if (editingPageId) {
        const { error } = await supabase.from('custom_pages').update(pageData).eq('id', editingPageId)
        if (error) throw error
      } else {
        const { error } = await supabase.from('custom_pages').insert(pageData)
        if (error) throw error
      }
      fetchCustomPages()
      setShowPageModal(false)
    } catch (err: any) {
      setPageFormError(err.message || 'Failed to save page.')
    } finally {
      setPageSubmitting(false)
    }
  }

  const handleDeletePage = async (id: string) => {
    if (!confirm('Delete this page?')) return
    const { error } = await supabase.from('custom_pages').delete().eq('id', id)
    if (error) return alert(error.message)
    setCustomPages((prev) => prev.filter((p) => p.id !== id))
  }

  const getProofUrl = (orderId: string) => `/api/admin/orders/proof?orderId=${encodeURIComponent(orderId)}`
  const pendingOrdersCount = orders.filter((o) => o.status === 'payment_submitted').length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#D4AF37] mb-2">
              <ShieldCheck className="h-3.5 w-3.5" /> Armed Forces Command Panel
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-[#0A192F] tracking-tight">
              Admin Operations Dashboard
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Manage Mock Test Payments, Army/Navy/PAF Quizzes, ISSB Candidate Evaluations, Passes &amp; Live Support.
            </p>
          </div>
          <Link
            href="/admin/cms"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0A192F] hover:bg-slate-800 px-5 py-3 text-sm font-bold text-[#D4AF37] shadow-sm transition-colors"
          >
            <Edit className="h-4 w-4" /> Website Editor (Brand &amp; Banner)
          </Link>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
          {[
            { id: 'orders', label: `Orders (${pendingOrdersCount} Pending)`, icon: Layers },
            { id: 'quiz', label: `Mock Quizzes (${quizzes.length})`, icon: Award },
            { id: 'users', label: `Candidates & ISSB (${users.length})`, icon: Users },
            { id: 'chat', label: `Live Chat${totalUnreadChats > 0 ? ` (${totalUnreadChats})` : ''}`, icon: MessageSquare },
            { id: 'blog', label: `Blog (${blogPosts.length})`, icon: FileText },
            { id: 'pages', label: `Custom Pages (${customPages.length})`, icon: FileText },
            { id: 'subscribers', label: `Subscribers (${subscribers.length})`, icon: Users },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id as AdminTab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all ${
                activeTab === id
                  ? 'bg-[#B8212E] text-white shadow-md'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Verified Earnings</span>
          <p className="mt-1 text-2xl font-black text-emerald-600 tabular-nums">
            PKR {orders.filter((o) => o.status === 'verified').reduce((s, o) => s + Number(o.total_price || 0), 0).toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Pending Proofs</span>
          <p className="mt-1 text-2xl font-black text-amber-600 tabular-nums">{pendingOrdersCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Mock Quizzes</span>
          <p className="mt-1 text-2xl font-black text-[#0A192F] tabular-nums">{quizzes.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Registered Candidates</span>
          <p className="mt-1 text-2xl font-black text-[#B8212E] tabular-nums">{users.length}</p>
        </div>
      </div>

      {/* TAB: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#0A192F]">
              Payment Verification Claims
            </h2>
            <button type="button" onClick={fetchOrders} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50">
              <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
          {loadingOrders ? (
            <div className="rounded-2xl border bg-white p-12 text-center text-sm text-slate-500">Loading orders…</div>
          ) : orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white p-12 text-center text-sm text-slate-400">No payment claims submitted yet.</div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className={`rounded-2xl border bg-white p-5 shadow-sm flex flex-col lg:flex-row gap-5 ${order.status === 'payment_submitted' ? 'border-[#B8212E]/40' : 'border-slate-200'}`}>
                  <div className="w-full lg:w-40 aspect-[3/4] shrink-0 rounded-xl overflow-hidden border bg-slate-50 relative group flex items-center justify-center">
                    {order.proof_image_url ? (
                      <>
                        <img src={getProofUrl(order.id)} alt="Payment proof" className="h-full w-full object-cover" />
                        <a href={getProofUrl(order.id)} target="_blank" rel="noreferrer" className="absolute inset-0 bg-[#0A192F]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[10px] font-bold text-white gap-1">
                          <ExternalLink className="h-4 w-4" /> View Receipt
                        </a>
                      </>
                    ) : (
                      <span className="text-[10px] text-slate-400">No receipt</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                      <div>
                        <p className="text-[10px] font-mono text-slate-400">ID: {order.id}</p>
                        <h3 className="font-bold text-[#0A192F]">
                          {order.profiles?.name || 'Candidate'} <span className="text-xs font-normal text-slate-500">({order.profiles?.email})</span>
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-700">{order.payment_method}</span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3 text-xs">
                      <div><span className="block text-[10px] uppercase text-slate-400 font-bold">Reference ID</span><span className="font-mono font-bold">{order.transaction_ref || 'N/A'}</span></div>
                      <div><span className="block text-[10px] uppercase text-slate-400 font-bold">Total</span><span className="font-black text-[#B8212E]">PKR {Number(order.total_price || 0).toFixed(0)}</span></div>
                      <div><span className="block text-[10px] uppercase text-slate-400 font-bold">Date</span><span>{new Date(order.created_at).toLocaleString()}</span></div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border p-3 text-xs space-y-1">
                      {order.order_items?.map((oi: any, idx: number) => (
                        <div key={idx} className="flex justify-between gap-2">
                          <span className="font-semibold text-slate-700">{oi.items?.title}</span>
                          <span className="font-bold">PKR {Number(oi.price || 0).toFixed(0)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {order.status === 'payment_submitted' && (
                        <>
                          <button type="button" onClick={() => handleVerifyOrder(order.id)} disabled={actionLoading !== null} className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white">
                            <Check className="h-4 w-4" /> Verify &amp; Unlock
                          </button>
                          <button type="button" onClick={() => { setRejectionOrderId(order.id); setRejectionReason('') }} disabled={actionLoading !== null} className="inline-flex items-center gap-1 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-xs font-bold text-white">
                            <X className="h-4 w-4" /> Reject
                          </button>
                        </>
                      )}
                      {order.status==="verified"&&order.order_items?.some((i:any)=>getIssbPlan(i.item_id))&&<button type="button" onClick={()=>handleRevokeIssbOrder(order.id)} disabled={actionLoading!==null} className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">Revoke ISSB access</button>}
                      {order.status!=="verified"&&<button type="button" onClick={() => handleDeleteOrder(order.id)} disabled={actionLoading !== null} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-rose-50 hover:text-rose-600">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: MOCK QUIZZES */}
      {activeTab === 'quiz' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider text-[#0A192F]">Armed Forces Mock Tests &amp; Academic Banks</h2>
              <p className="text-xs text-slate-500">Create free or paid tests for Army, Navy, PAF, Verbal, Non-Verbal &amp; ISSB.</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowBulkQuizModal(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A192F] px-4 py-2.5 text-xs font-bold text-[#D4AF37]">
                <Upload className="h-4 w-4" /> Bulk Import JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingQuizId(null)
                  setQuizTitle('')
                  setQuizDescription('')
                  setQuizCategory('PMA Long Course')
                  setQuizPaid(false)
                  setQuizPrice('0')
                  setQuizFormError(null)
                  setShowQuizModal(true)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8212E] px-4 py-2.5 text-xs font-bold text-white"
              >
                <Plus className="h-4 w-4" /> Create Mock Test
              </button>
            </div>
          </div>

          {loadingQuizzes ? (
            <div className="rounded-2xl border bg-white p-12 text-center text-sm text-slate-500">Loading quizzes…</div>
          ) : quizzes.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white p-12 text-center text-sm text-slate-400">No quizzes created yet.</div>
          ) : (
            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div key={quiz.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-black text-[#0A192F]">{quiz.title}</h3>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">{quiz.category}</span>
                        <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-[#B8212E]">{quiz.quiz_questions?.length || 0} MCQs</span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${quiz.is_paid ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}`}>
                          {quiz.is_paid ? `PKR ${quiz.price}` : 'FREE'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{quiz.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedQuizId(quiz.id)
                          setQuestionText('')
                          setOpt1('')
                          setOpt2('')
                          setOpt3('')
                          setOpt4('')
                          setCorrectIdx(0)
                          setQuestionFormError(null)
                          setShowQuestionModal(true)
                        }}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white"
                      >
                        + Add MCQ
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingQuizId(quiz.id)
                          setQuizTitle(quiz.title)
                          setQuizDescription(quiz.description)
                          setQuizCategory(quiz.category || 'PMA Long Course')
                          setQuizPaid(quiz.is_paid === true)
                          setQuizPrice(String(quiz.price || 0))
                          setQuizFormError(null)
                          setShowQuizModal(true)
                        }}
                        className="rounded-lg border p-1.5 text-slate-600 hover:bg-slate-50"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={() => handleDeleteQuiz(quiz.id)} className="rounded-lg border p-1.5 text-rose-600 hover:bg-rose-50">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {quiz.quiz_questions?.length > 0 && (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {quiz.quiz_questions.map((q: any, idx: number) => (
                        <div key={q.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs">
                          <div className="flex justify-between gap-2 font-bold text-slate-800">
                            <span>{idx + 1}. {q.question_text}</span>
                            <button type="button" onClick={() => handleDeleteQuestion(q.id)} className="text-slate-400 hover:text-rose-600"><X className="h-3.5 w-3.5" /></button>
                          </div>
                          <div className="mt-1.5 grid sm:grid-cols-2 gap-1 text-[11px]">
                            {q.options?.map((o: string, oi: number) => (
                              <span key={oi} className={oi === q.correct_option_index ? 'font-bold text-emerald-700' : 'text-slate-500'}>
                                {['A', 'B', 'C', 'D'][oi]}. {o}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: CANDIDATES & ISSB EVALUATIONS */}
      {activeTab === 'users' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#0A192F]">Candidates, Passes &amp; ISSB Evaluations</h2>
            <button type="button" onClick={handleExportUsers} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white">
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          </div>
          {loadingUsers ? (
            <div className="rounded-2xl border bg-white p-12 text-center text-sm text-slate-500">Loading candidates…</div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {users.map((u) => (
                <div key={u.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm relative">
                  {u.is_admin && (
                    <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-black uppercase text-amber-800">Admin</span>
                  )}
                  <div>
                    <h3 className="font-bold text-[#0A192F] truncate">{u.name || u.full_name || 'Candidate'}</h3>
                    <p className="text-xs text-slate-500 truncate">{u.email}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border p-3 text-xs space-y-1">
                    <div className="flex justify-between"><span className="text-slate-500">Plan:</span><strong className={u.premium_plan && u.premium_plan !== 'free' ? 'text-emerald-700 uppercase' : 'text-slate-500 uppercase'}>{u.premium_plan || 'free'}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-500">AI Credits:</span><strong>{u.ai_credits ?? 3}</strong></div>
                    {u.city && <div className="flex justify-between"><span className="text-slate-500">City:</span><span>{u.city}</span></div>}
                  </div>
                  {u.premium_plan && u.premium_plan !== 'free' ? (
                    <button type="button" onClick={() => handleGrantPremium(u.id, 'free')} className="w-full rounded-xl border border-rose-200 bg-rose-50 py-2 text-[11px] font-black uppercase text-rose-700">
                      Revoke Pass
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button type="button" onClick={() => handleGrantPremium(u.id, 'weekly')} className="flex-1 rounded-xl border border-amber-200 bg-amber-50 py-2 text-[10px] font-black uppercase text-amber-800">
                        Weekly Pass
                      </button>
                      <button type="button" onClick={() => handleGrantPremium(u.id, 'monthly')} className="flex-1 rounded-xl border border-emerald-200 bg-emerald-50 py-2 text-[10px] font-black uppercase text-emerald-800">
                        Monthly Pass
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => { setSelectedUser(u); setShowEvaluationsPanel(true) }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A192F] py-2.5 text-[11px] font-black uppercase text-[#D4AF37]"
                  >
                    <ClipboardList className="h-3.5 w-3.5" /> View ISSB Evaluations
                  </button>
                </div>
              ))}
            </div>
          )}
          {showEvaluationsPanel && selectedUser && (
            <UserEvaluationsPanel userId={selectedUser.id} onClose={() => { setShowEvaluationsPanel(false); setSelectedUser(null) }} />
          )}
        </div>
      )}

      {/* TAB: LIVE CHAT */}
      {activeTab === 'chat' && (
        <div className="flex flex-col md:flex-row gap-4 h-[580px] rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r bg-slate-50 flex flex-col">
            <div className="p-4 border-b bg-white font-bold text-sm text-[#0A192F]">Candidate Chats ({chatSessions.length})</div>
            <div className="flex-1 overflow-y-auto divide-y">
              {chatSessions.length === 0 ? (
                <p className="p-6 text-center text-xs text-slate-400">No chat sessions yet</p>
              ) : (
                chatSessions.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedChatSessionId(s.id)}
                    className={`w-full p-4 text-left hover:bg-white relative ${selectedChatSessionId === s.id ? 'bg-white border-l-4 border-l-[#B8212E]' : ''}`}
                  >
                    <p className="font-bold text-xs text-[#0A192F] truncate">{s.user_identifier}</p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{s.last_message || 'New session'}</p>
                    {(s.unread_admin_count || 0) > 0 && (
                      <span className="absolute right-3 top-3 rounded-full bg-[#B8212E] px-1.5 py-0.5 text-[9px] font-bold text-white">{s.unread_admin_count}</span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
          <div className="flex-1 flex flex-col bg-slate-50">
            {!selectedChatSessionId ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-2">
                <MessageSquare className="h-10 w-10 opacity-30" />
                <p className="text-sm font-semibold">Select a session to reply</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((m) => (
                    <div key={m.id} className={`flex ${m.sender_role === 'admin' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-xs font-medium ${m.sender_role === 'admin' ? 'bg-[#0A192F] text-white' : 'bg-white border text-slate-800'}`}>
                        {m.message}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleAdminSendReply} className="p-3 bg-white border-t flex gap-2">
                  <input value={adminReply} onChange={(e) => setAdminReply(e.target.value)} placeholder="Reply to candidate…" className="flex-1 rounded-xl border px-4 py-2 text-xs" />
                  <button type="submit" className="rounded-xl bg-[#B8212E] px-5 py-2 text-xs font-bold text-white">Send</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB: BLOG */}
      {activeTab === 'blog' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#0A192F]">Armed Forces Updates &amp; Articles</h2>
            <button
              type="button"
              onClick={() => {
                setEditingBlogPostId(null)
                setBlogTitle('')
                setBlogSlug('')
                setBlogSummary('')
                setBlogContent('')
                setBlogCoverUrl('')
                setBlogFormError(null)
                setShowBlogModal(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8212E] px-4 py-2 text-xs font-bold text-white"
            >
              <Plus className="h-4 w-4" /> Write Article
            </button>
          </div>
          {loadingBlog ? (
            <div className="rounded-2xl border bg-white p-12 text-center text-sm text-slate-500">Loading posts…</div>
          ) : blogPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white p-12 text-center text-sm text-slate-400">No articles yet.</div>
          ) : (
            <div className="space-y-3">
              {blogPosts.map((post) => (
                <div key={post.id} className="rounded-2xl border bg-white p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#0A192F] truncate">{post.title}</h3>
                    <p className="text-xs text-slate-500 truncate">/blog/{post.slug} · {new Date(post.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button type="button" onClick={() => { setEditingBlogPostId(post.id); setBlogTitle(post.title); setBlogSlug(post.slug); setBlogSummary(post.summary); setBlogContent(post.content); setBlogCoverUrl(post.cover_url || ''); setShowBlogModal(true) }} className="rounded-lg border p-2 text-slate-600"><Edit className="h-4 w-4" /></button>
                    <button type="button" onClick={() => handleDeleteBlogPost(post.id)} className="rounded-lg border p-2 text-rose-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: CUSTOM PAGES */}
      {activeTab === 'pages' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#0A192F]">Custom Pages (/p/...)</h2>
            <button
              type="button"
              onClick={() => { setEditingPageId(null); setPageTitle(''); setPageSlug(''); setPageContent(''); setPageFormError(null); setShowPageModal(true) }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8212E] px-4 py-2 text-xs font-bold text-white"
            >
              <Plus className="h-4 w-4" /> Create Page
            </button>
          </div>
          {loadingPages ? (
            <div className="rounded-2xl border bg-white p-12 text-center text-sm text-slate-500">Loading pages…</div>
          ) : (
            <div className="space-y-3">
              {customPages.map((p) => (
                <div key={p.id} className="rounded-2xl border bg-white p-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-[#0A192F]">{p.title}</h3>
                    <p className="text-xs text-slate-500">/p/{p.slug}</p>
                  </div>
                  <div className="flex gap-2">
                    <a href={`/p/${p.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border p-2 text-slate-600"><ExternalLink className="h-4 w-4" /></a>
                    <button type="button" onClick={() => { setEditingPageId(p.id); setPageTitle(p.title); setPageSlug(p.slug); setPageContent(p.content); setShowPageModal(true) }} className="rounded-lg border p-2 text-slate-600"><Edit className="h-4 w-4" /></button>
                    <button type="button" onClick={() => handleDeletePage(p.id)} className="rounded-lg border p-2 text-rose-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: SUBSCRIBERS */}
      {activeTab === 'subscribers' && (
        <div className="rounded-2xl border bg-white overflow-hidden max-w-xl shadow-sm">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-sm font-black text-[#0A192F]">Candidate Email Subscribers ({subscribers.length})</h2>
            <button type="button" onClick={fetchSubscribers} className="text-xs font-bold text-[#B8212E]">Refresh</button>
          </div>
          {loadingSubscribers ? (
            <p className="p-8 text-center text-sm text-slate-500">Loading…</p>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr><th className="px-4 py-2.5">Email</th><th className="px-4 py-2.5">Date</th></tr>
              </thead>
              <tbody className="divide-y">
                {subscribers.map((s) => (
                  <tr key={s.id}><td className="px-4 py-2.5 font-semibold">{s.email}</td><td className="px-4 py-2.5 text-slate-500">{new Date(s.created_at).toLocaleDateString()}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* MODAL: QUIZ */}
      {showQuizModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl relative">
            <button type="button" onClick={() => setShowQuizModal(false)} className="absolute right-4 top-4 text-slate-400"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-black text-[#0A192F]">{editingQuizId ? 'Edit Mock Quiz' : 'Create Armed Forces Mock Quiz'}</h3>
            {quizFormError && <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 flex gap-2"><ShieldAlert className="h-4 w-4 shrink-0" />{quizFormError}</div>}
            <form onSubmit={handleSaveQuiz} className="space-y-3 text-xs font-bold">
              <label className="block">Quiz Title<input required value={quizTitle} onChange={(e) => setQuizTitle(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5" placeholder="e.g. PMA Long Course Physics Set 1" /></label>
              <label className="block">Category<select value={quizCategory} onChange={(e) => setQuizCategory(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5">{Array.from(new Set([quizCategory, ...FORCES_QUIZ_CATEGORIES])).map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
              <label className="block">Description<textarea required rows={3} value={quizDescription} onChange={(e) => setQuizDescription(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5" /></label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={quizPaid} onChange={(e) => setQuizPaid(e.target.checked)} /> Paid mock test</label>
              {quizPaid && <label className="block">Price (PKR)<input type="number" min="1" required value={quizPrice} onChange={(e) => setQuizPrice(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5" /></label>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowQuizModal(false)} className="rounded-xl border px-4 py-2">Cancel</button>
                <button type="submit" disabled={quizSubmitting} className="rounded-xl bg-[#B8212E] px-5 py-2 text-white">{quizSubmitting ? 'Saving…' : 'Save Quiz'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BULK QUIZ */}
      {showBulkQuizModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl relative">
            <button type="button" onClick={() => setShowBulkQuizModal(false)} className="absolute right-4 top-4 text-slate-400"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-black text-[#0A192F]">Bulk Import Quiz (JSON)</h3>
            {quizFormError && <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{quizFormError}</div>}
            <form onSubmit={handleBulkUploadQuiz} className="space-y-4 text-xs font-bold">
              <input type="file" accept=".json" required onChange={(e) => setBulkQuizFile(e.target.files?.[0] || null)} className="w-full rounded-xl border p-3" />
              <a href="/quiz-template.json" download className="text-blue-600 underline inline-block">Download JSON Template</a>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowBulkQuizModal(false)} className="rounded-xl border px-4 py-2">Cancel</button>
                <button type="submit" disabled={bulkQuizUploading} className="rounded-xl bg-[#0A192F] px-5 py-2 text-[#D4AF37]">{bulkQuizUploading ? 'Importing…' : 'Import'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD QUESTION */}
      {showQuestionModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl relative">
            <button type="button" onClick={() => setShowQuestionModal(false)} className="absolute right-4 top-4 text-slate-400"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-black text-[#0A192F]">Add MCQ Question</h3>
            {questionFormError && <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{questionFormError}</div>}
            <form onSubmit={handleSaveQuestion} className="space-y-3 text-xs font-bold">
              <label className="block">Question<textarea required rows={2} value={questionText} onChange={(e) => setQuestionText(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">Option A<input required value={opt1} onChange={(e) => setOpt1(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
                <label className="block">Option B<input required value={opt2} onChange={(e) => setOpt2(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
                <label className="block">Option C<input required value={opt3} onChange={(e) => setOpt3(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
                <label className="block">Option D<input required value={opt4} onChange={(e) => setOpt4(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              </div>
              <label className="block">Correct Answer<select value={correctIdx} onChange={(e) => setCorrectIdx(Number(e.target.value))} className="mt-1 w-full rounded-xl border px-3 py-2"><option value={0}>Option A</option><option value={1}>Option B</option><option value={2}>Option C</option><option value={3}>Option D</option></select></label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowQuestionModal(false)} className="rounded-xl border px-4 py-2">Cancel</button>
                <button type="submit" disabled={questionSubmitting} className="rounded-xl bg-[#B8212E] px-5 py-2 text-white">Add MCQ</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BLOG */}
      {showBlogModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative">
            <button type="button" onClick={() => setShowBlogModal(false)} className="absolute right-4 top-4 text-slate-400"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-black text-[#0A192F]">{editingBlogPostId ? 'Edit Article' : 'Write Article'}</h3>
            {blogFormError && <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{blogFormError}</div>}
            <form onSubmit={handleSaveBlogPost} className="space-y-3 text-xs font-bold">
              <label className="block">Title<input required value={blogTitle} onChange={(e) => { setBlogTitle(e.target.value); if (!editingBlogPostId) setBlogSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) }} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <label className="block">Slug<input required value={blogSlug} onChange={(e) => setBlogSlug(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2 font-mono" /></label>
              <label className="block">Summary<input required value={blogSummary} onChange={(e) => setBlogSummary(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <label className="block">Cover Image URL<input value={blogCoverUrl} onChange={(e) => setBlogCoverUrl(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <label className="block">Content<textarea required rows={8} value={blogContent} onChange={(e) => setBlogContent(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowBlogModal(false)} className="rounded-xl border px-4 py-2">Cancel</button>
                <button type="submit" disabled={blogSubmitting} className="rounded-xl bg-[#B8212E] px-5 py-2 text-white">{blogSubmitting ? 'Saving…' : 'Publish'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PAGE */}
      {showPageModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative">
            <button type="button" onClick={() => setShowPageModal(false)} className="absolute right-4 top-4 text-slate-400"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-black text-[#0A192F]">{editingPageId ? 'Edit Custom Page' : 'Create Custom Page'}</h3>
            {pageFormError && <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{pageFormError}</div>}
            <form onSubmit={handleSavePage} className="space-y-3 text-xs font-bold">
              <label className="block">Title<input required value={pageTitle} onChange={(e) => setPageTitle(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <label className="block">Slug<input required disabled={!!editingPageId} value={pageSlug} onChange={(e) => setPageSlug(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2 font-mono disabled:opacity-50" /></label>
              <label className="block">Content<textarea required rows={8} value={pageContent} onChange={(e) => setPageContent(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowPageModal(false)} className="rounded-xl border px-4 py-2">Cancel</button>
                <button type="submit" disabled={pageSubmitting} className="rounded-xl bg-[#B8212E] px-5 py-2 text-white">{pageSubmitting ? 'Saving…' : 'Save Page'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: REJECT ORDER */}
      {rejectionOrderId && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-[#0A192F]">Reject Payment Proof</h3>
            <textarea rows={3} value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} className="w-full rounded-xl border p-3 text-xs" placeholder="Reason (e.g. Transaction ID not found)" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRejectionOrderId(null)} className="rounded-xl border px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="button" onClick={handleRejectOrder} className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white">Submit Rejection</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
