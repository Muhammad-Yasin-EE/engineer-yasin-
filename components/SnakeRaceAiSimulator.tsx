'use client'


import { DeviceReview, ReportView } from '@/components/PracticeEvaluation'
import type { Report } from '@/lib/ai/practice-engine'
import { useState } from 'react'
import { additionalSnakeScenarios } from '@/lib/data/issbPracticeExpansion'
import { BrainCircuit, Flag, ShieldAlert, Sparkles, Users } from 'lucide-react'
import { FreemiumModal } from '@/components/FreemiumModal'

const fallbackSnakeScenarios = [
  {
    id: 'snake-1',
    image_url: '/images/gto/snake_race.jpg',
    narrative: 'Your squad is crossing the Parallel High Walls. Two members are already on top, but the shortest member of your team is struggling to climb up, and an opposing squad is shouting their war cry while catching up. What do you do?',
  }
];

export default function SnakeRaceAiSimulator() {
  const [scenarios] = useState([...fallbackSnakeScenarios, ...additionalSnakeScenarios])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [plan, setPlan] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Report | null>(null)
  const [showFreemiumModal, setShowFreemiumModal] = useState(false)

  const handleEvaluate = async () => {
    if (plan.length < 20) {
      setError('Please describe your team action in detail.')
      return
    }
    
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const { evaluateSnakeRacePlan } = await import('@/lib/ai/local-practice')
      const res = await evaluateSnakeRacePlan(scenarios[currentIdx].narrative, plan)
      
      if (res.error) {
        if (res.error === 'insufficient_credits') {
          setShowFreemiumModal(true)
        } else {
          setError(res.error)
        }
      } else if (res.success && res.data) {
        setResult(res.data)
      }
    } catch(err) {
      setError('Practice evaluation failed.')
    }
    
    setLoading(false)
  }

  return (
    <div className="w-full mt-16 bg-[#0A192F] rounded-3xl p-6 md:p-10 border border-[#1A2E4C] shadow-2xl">
      <FreemiumModal isOpen={showFreemiumModal} onClose={() => setShowFreemiumModal(false)} />
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase flex items-center gap-3">
          <Users className="w-8 h-8 text-amber-500" />
          Interactive Snake Race AI
        </h2>
        <p className="text-gray-400 mt-2 font-medium max-w-2xl">
          Read the high-pressure race scenario and describe your immediate leadership action.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-rose-950/30 border border-rose-900/50 rounded-3xl p-6">
            <h3 className="font-black text-rose-400 mb-2 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Race Scenario
            </h3>
            <p className="text-sm font-bold text-gray-300 mb-4">{scenarios[currentIdx].narrative}</p>
            <label className="block text-sm font-bold text-white mb-2" htmlFor="scenario-select">Practice scenario ({currentIdx + 1}/{scenarios.length})</label>
            <select id="scenario-select" value={currentIdx} disabled={loading} onChange={e=>{setCurrentIdx(Number(e.target.value));setPlan('');setResult(null);setError('')}} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white">{scenarios.map((s,i)=><option key={s.id} value={i}>Scenario {i+1}{i>0?' — Original practice':''}</option>)}</select>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-sm">
            <h3 className="font-black text-white mb-2 uppercase tracking-wider text-sm">Your Action</h3>
            <textarea
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              placeholder="I will loudly shout our war cry and then..."
              className="w-full h-32 bg-slate-950 border border-slate-800 text-gray-200 text-sm rounded-2xl p-5 focus:outline-none focus:border-amber-500 shadow-inner resize-none transition-all"
            />
            
            {error && <p className="text-xs font-bold text-[#B8212E] mt-3">⚠️ {error}</p>}
            
            <button
              onClick={handleEvaluate}
              disabled={loading || !plan.trim()}
              className="mt-4 w-full py-4 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 text-white font-black rounded-2xl text-sm uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <><BrainCircuit className="w-5 h-5 animate-spin" /> Analyzing Strategy...</>
              ) : (
                <><Sparkles className="w-5 h-5" /> Evaluate My Action</>
              )}
            </button>
          </div>

          {result && <div className="space-y-3"><ReportView report={result}/><DeviceReview prompt={scenarios[currentIdx].narrative} answer={plan}/></div>}
        </div>
      </div>
    </div>
  )
}
