'use server'
// Compatibility action; no AI API or credit deductions. New ISSB UI evaluates on device.
import { evaluateIOPlan as local } from '@/lib/ai/local-practice'
export async function evaluateIOPlan(...args: Parameters<typeof local>){return local(...args)}
