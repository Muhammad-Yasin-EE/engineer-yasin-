'use server'

import { checkAndDeductAICredits } from '@/lib/ai/credits'

/**
 * Checks eligibility without charging for starting a test.
 * This should be called from the client component on the "Start Test" button.
 */
export async function deductCreditForTest() {
  const result = await checkAndDeductAICredits('check')
  return result
}
