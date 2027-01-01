'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, RefreshCw, Layers } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

type Flashcard = {
  id: string
  category: string
  front_text: string
  back_text: string
}

const fallbackFlashcards: Flashcard[] = [
  { id: 'f1', category: 'General Knowledge', front_text: 'What is the highest military award of Pakistan?', back_text: 'Nishan-e-Haider' },
  { id: 'f2', category: 'Psychological', front_text: 'What does OPI stand for in ISSB?', back_text: 'Officer Personality Inventory' },
  { id: 'f3', category: 'GTO Task', front_text: 'What does the Red Color signify in GTO tasks?', back_text: 'Out of Bounds (Cannot be touched by candidate or material)' },
  { id: 'f4', category: 'GTO Task', front_text: 'What does the White Color signify in GTO?', back_text: 'Safe Zone (Can be touched by candidate and material)' },
  { id: 'f5', category: 'Interview', front_text: 'What is the primary focus of the Deputy President (DP) Interview?', back_text: 'Assessing your confidence, truthfulness, and emotional stability under pressure' },
  { id: 'f6', category: 'Psychological', front_text: 'What does TAT stand for?', back_text: 'Thematic Apperception Test (Picture Story Writing)' },
  { id: 'f7', category: 'General Knowledge', front_text: 'Name the first recipient of Nishan-e-Haider.', back_text: 'Captain Raja Muhammad Sarwar Shaheed' },
  { id: 'f8', category: 'Psychological', front_text: 'What is WAT?', back_text: 'Word Association Test (Writing spontaneous sentences on given words)' },
  { id: 'f9', category: 'GTO Task', front_text: 'What is the 4-Feet Rule in GTO?', back_text: 'A candidate cannot jump over a gap greater than 4 feet.' },
  { id: 'f10', category: 'Interview', front_text: 'If asked a question you do not know, what is the best response?', back_text: 'Say "Sorry Sir, I do not know" confidently instead of guessing.' },
];

export default function FlashcardsPage() {
  const [cards, setCards] = useState<Flashcard[]>([])
  const [originalCards, setOriginalCards] = useState<Flashcard[]>([])
  const [loading, setLoading] = useState(true)
  const [swiped, setSwiped] = useState<{ id: string, dir: 'left' | 'right' }[]>([])
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    async function loadCards() {
      try {
        const { data, error } = await supabase.from('flashcards').select('*')
        let finalData = data;
        
        // If Supabase fails or table is empty, use the fallback
        if (error || !data || data.length === 0) {
          finalData = fallbackFlashcards;
        }

        if (finalData && finalData.length > 0) {
          // shuffle
          const shuffled = finalData.sort(() => 0.5 - Math.random())
          setCards(shuffled)
          setOriginalCards(shuffled)
        }
      } catch (err) {
        // Ultimate fallback
        const shuffled = fallbackFlashcards.sort(() => 0.5 - Math.random())
        setCards(shuffled)
        setOriginalCards(shuffled)
      } finally {
        setLoading(false)
      }
    }
    loadCards()
  }, [])

  const activeCardIndex = cards.length - 1
  const activeCard = cards[activeCardIndex]

  const handleDragEnd = (event: any, info: any) => {
    const swipeThreshold = 100
    if (info.offset.x > swipeThreshold) {
      handleSwipe('right')
    } else if (info.offset.x < -swipeThreshold) {
      handleSwipe('left')
    }
  }

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!activeCard) return
    setSwiped(prev => [...prev, { id: activeCard.id, dir: direction }])
    setCards(prev => prev.slice(0, -1))
    setFlipped(false)
  }

  const resetCards = () => {
    setCards(originalCards)
    setSwiped([])
    setFlipped(false)
  }

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center font-bold text-gray-500"><div><h1 className="text-xl font-black text-slate-900 mb-2">Revision Flashcards</h1><p role="status">Loading flashcards…</p></div></div>
  }

  return (
    <div className="bg-slate-50 h-[100dvh] flex flex-col overflow-hidden fixed inset-0">
      
      {/* Header */}
      <div className="p-4 sm:p-6 flex items-center justify-between border-b border-gray-200 bg-white z-10 shrink-0 shadow-sm">
        <Link href="/issb" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#B8212E] transition-colors uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <h1 className="text-lg sm:text-xl font-black text-[#0A192F] uppercase tracking-widest flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-500" />
          Speed Review
        </h1>
        <div className="text-xs font-bold bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">
          {cards.length} left
        </div>
      </div>

      {/* Main Board */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-start p-4 sm:p-8 relative">
        <div className="w-full max-w-sm h-[340px] sm:h-[460px] shrink-0 relative">
          
          <AnimatePresence>
            {cards.length > 0 ? (
              cards.map((card, idx) => {
                const isActive = idx === activeCardIndex
                return (
                  <motion.div
                    key={card.id}
                    className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing origin-bottom"
                    style={{
                      zIndex: idx,
                    }}
                    initial={{ scale: 0.95, opacity: 0, y: -20 }}
                    animate={{ 
                      scale: isActive ? 1 : 1 - (activeCardIndex - idx) * 0.05, 
                      opacity: isActive ? 1 : 1 - (activeCardIndex - idx) * 0.2,
                      y: isActive ? 0 : (activeCardIndex - idx) * 10
                    }}
                    exit={{ x: swiped[swiped.length - 1]?.dir === 'right' ? 300 : -300, opacity: 0, rotate: swiped[swiped.length - 1]?.dir === 'right' ? 15 : -15 }}
                    transition={{ duration: 0.3 }}
                    drag={isActive ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={isActive ? handleDragEnd : undefined}
                    onClick={() => isActive && setFlipped(!flipped)}
                  >
                    <div className="w-full h-full preserve-3d transition-transform duration-500 relative" style={{ transform: flipped && isActive ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                      
                      {/* FRONT OF CARD */}
                      <div className="absolute inset-0 backface-hidden bg-white border-2 border-gray-200 rounded-[2rem] shadow-xl p-5 sm:p-8 flex flex-col items-center justify-center text-center gap-4">
                        <span className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest text-amber-500 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                          {card.category}
                        </span>
                        
                        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">
                          {card.front_text}
                        </h2>
                        
                        <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          Tap to flip
                        </p>
                      </div>

                      {/* BACK OF CARD */}
                      <div className="absolute inset-0 backface-hidden bg-[#0A192F] border-2 border-[#0A192F] rounded-[2rem] shadow-xl p-5 sm:p-8 flex flex-col items-center justify-center text-center gap-4" style={{ transform: 'rotateY(180deg)' }}>
                        <h2 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                          {card.back_text}
                        </h2>
                        <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">
                          Swipe Right = I Know It <br/> Swipe Left = Needs Review
                        </p>
                      </div>

                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-white border-2 border-dashed border-gray-300 rounded-[2rem]">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                  <Layers className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase">Deck Completed!</h2>
                <p className="text-gray-500 text-sm font-medium mb-8">
                  You knew {swiped.filter(s => s.dir === 'right').length} out of {originalCards.length} concepts.
                </p>
                <button 
                  onClick={resetCards}
                  className="px-8 py-4 bg-[#B8212E] text-white font-black rounded-xl uppercase tracking-widest flex items-center gap-2 shadow-lg hover:bg-rose-700 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" /> Start Again
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Swipe Indicators */}
        {cards.length > 0 && (
          <div className="flex w-full max-w-sm shrink-0 justify-between mt-5 sm:mt-8 px-4 pb-3">
            <button 
              aria-label="Needs review"
              onClick={() => handleSwipe('left')}
              className="w-16 h-16 rounded-full bg-white border-2 border-rose-200 text-rose-500 shadow-md flex items-center justify-center hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <span className="font-black text-xl">✗</span>
            </button>
            <button 
              aria-label="I know it"
              onClick={() => handleSwipe('right')}
              className="w-16 h-16 rounded-full bg-white border-2 border-emerald-200 text-emerald-500 shadow-md flex items-center justify-center hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              <span className="font-black text-xl">✓</span>
            </button>
          </div>
        )}

      </div>

      <style>{`
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  )
}
