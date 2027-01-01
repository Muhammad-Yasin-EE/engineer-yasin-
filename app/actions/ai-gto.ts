'use server'
// Compatibility action; no AI API or credit deductions. New ISSB UI evaluates on device.
import { evaluateGTOPlan as local } from '@/lib/ai/local-practice'
export async function evaluateGTOPlan(...args: Parameters<typeof local>){return local(...args)}
