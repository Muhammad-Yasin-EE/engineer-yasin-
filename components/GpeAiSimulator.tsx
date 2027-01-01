'use client'


import { DeviceReview, ReportView } from '@/components/PracticeEvaluation'
import type { Report } from '@/lib/ai/practice-engine'
import { useState } from 'react'
import { additionalGpeScenarios } from '@/lib/data/issbPracticeExpansion'
import { BrainCircuit, MapPin, ShieldAlert, Sparkles } from 'lucide-react'
import { FreemiumModal } from '@/components/FreemiumModal'

const fallbackGPEScenarios = [
  {
    id: 'gpe-1',
    image_url: '/images/gto/gpe.jpg',
    narrative: 'You are a group of 8 cadets. At 16:00, you learn armed dacoits planted a detonator on the Karakorum Express railway line (train arrives at 17:00). Meanwhile, two injured passengers from a rickshaw accident need immediate hospital aid. You have a jeep and your college gate locks at 18:00.',
  }
];

export default function GpeAiSimulator() {
  const [scenarios] = useState([...fallbackGPEScenarios, ...additionalGpeScenarios])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [priorities, setPriorities] = useState('')
  const [plan, setPlan] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Report | null>(null)
  const [showFreemiumModal, setShowFreemiumModal] = useState(false)

  const handleEvaluate = async () => {
    if (plan.length < 30 || priorities.length < 10) {
      setError('Please provide both priorities and a detailed action plan.')
      return
    }
    
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const { evaluateGPEPlan } = await import('@/lib/ai/local-practice')
      const res = await evaluateGPEPlan(scenarios[currentIdx].narrative, priorities, plan)
      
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
          <MapPin className="w-8 h-8 text-amber-500" />
          Interactive GPE Map Simulator
        </h2>
        <p className="text-gray-400 mt-2 font-medium max-w-2xl">
          Read the crisis narrative, list your priorities, and delegate resources. Review observable planning criteria without credits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-3xl p-6">
            <h3 className="font-black text-emerald-400 mb-2 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Scenario Briefing
            </h3>
            <p className="text-sm font-bold text-gray-300 mb-4">{scenarios[currentIdx].narrative}</p>
            <label className="block text-sm font-bold text-white mb-2" htmlFor="scenario-select">Practice scenario ({currentIdx + 1}/{scenarios.length})</label>
            <select id="scenario-select" value={currentIdx} disabled={loading} onChange={e=>{setCurrentIdx(Number(e.target.value));setPriorities('');setPlan('');setResult(null);setError('')}} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white">{scenarios.map((s,i)=><option key={s.id} value={i}>Scenario {i+1}{i>0?' — Original practice':''}</option>)}</select>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-sm">
            <h3 className="font-black text-white mb-2 uppercase tracking-wider text-sm">Your Priorities</h3>
            <input
              type="text"
              value={priorities}
              onChange={(e) => setPriorities(e.target.value)}
              placeholder="e.g. 1. Save injured, 2. Stop train, 3. College"
              className="w-full mb-4 bg-slate-950 border border-slate-800 text-gray-200 text-sm rounded-2xl p-4 focus:outline-none focus:border-amber-500 shadow-inner transition-all"
            />
            
            <h3 className="font-black text-white mb-2 uppercase tracking-wider text-sm">Resource Delegation Plan</h3>
            <textarea
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              placeholder="I will divide the 8 members into 3 sub-teams..."
              className="w-full h-32 bg-slate-950 border border-slate-800 text-gray-200 text-sm rounded-2xl p-5 focus:outline-none focus:border-amber-500 shadow-inner resize-none transition-all"
            />
            
            {error && <p className="text-xs font-bold text-[#B8212E] mt-3">⚠️ {error}</p>}
            
            <button
              onClick={handleEvaluate}
              disabled={loading || !plan.trim() || !priorities.trim()}
              className="mt-4 w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-black rounded-2xl text-sm uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <><BrainCircuit className="w-5 h-5 animate-spin" /> Analyzing Strategy...</>
              ) : (
                <><Sparkles className="w-5 h-5" /> Evaluate My Plan</>
              )}
            </button>
          </div>

          {result && <div className="space-y-3"><ReportView report={result}/><DeviceReview prompt={scenarios[currentIdx].narrative} answer={priorities+' '+plan}/></div>}
        </div>
      </div>
    </div>
  )
}
