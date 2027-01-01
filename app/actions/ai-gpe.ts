'use server'
// Compatibility action; no AI API or credit deductions. New ISSB UI evaluates on device.
import { evaluateGPEPlan as local } from '@/lib/ai/local-practice'
export async function evaluateGPEPlan(...args: Parameters<typeof local>){return local(...args)}
