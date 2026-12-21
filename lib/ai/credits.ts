import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export type AICreditCheckResult =
  | { allowed: true; isPremium: boolean; creditsRemaining: number; userId: string }
  | { allowed: false; reason: 'not_logged_in' | 'no_credits' | 'plan_expired' }

/** Previewing an exercise is free; only the server-side evaluation consumes a credit. */
export async function checkAndDeductAICredits(action: 'check' | 'start' | 'submit' = 'start'): Promise<AICreditCheckResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { allowed: false, reason: 'not_logged_in' }

  for (let retry = 0; retry < 3; retry++) {
    const { data: profile, error } = await supabase.from('profiles')
      .select('ai_credits, premium_plan, premium_expiry, is_admin').eq('id', user.id).single()
    if (error || !profile) return { allowed: false, reason: 'no_credits' }
    const credits = Math.max(0, Number(profile.ai_credits) || 0)
    if (profile.is_admin) return { allowed: true, isPremium: true, creditsRemaining: credits, userId: user.id }
    const paidPlan = profile.premium_plan === 'weekly' || profile.premium_plan === 'monthly'
    if (paidPlan) {
      const expiry = Date.parse(profile.premium_expiry || '')
      if (!Number.isFinite(expiry) || expiry <= Date.now()) return { allowed: false, reason: 'plan_expired' }
      return { allowed: true, isPremium: true, creditsRemaining: credits, userId: user.id }
    }
    if (!credits) return { allowed: false, reason: 'no_credits' }
    if (action === 'check') return { allowed: true, isPremium: false, creditsRemaining: credits, userId: user.id }

    // Compare-and-swap prevents concurrent evaluations spending the same credit.
    const { data: updated, error: updateError } = await createAdminClient().from('profiles')
      .update({ ai_credits: credits - 1 }).eq('id', user.id).eq('ai_credits', credits)
      .select('ai_credits').maybeSingle()
    if (updateError) {
      console.error('AI credit deduction failed', updateError)
      return { allowed: false, reason: 'no_credits' }
    }
    if (updated) return { allowed: true, isPremium: false, creditsRemaining: credits - 1, userId: user.id }
  }
  return { allowed: false, reason: 'no_credits' }
}
