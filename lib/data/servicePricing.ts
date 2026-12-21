const CATEGORY_PRICES: Record<string, number> = {
  'Programming':          1500,
  '3D Modeling':          1800,
  'MATLAB & Simulink':    2500,
  'Hardware & PCB':       2000,
  'Tutoring':              900,
  'Some Completed Projects': 1200,
}

const DEFAULT_PRICE = 1200

export function getPriceForService(category: string, id: string): number {
  const base = CATEGORY_PRICES[category] ?? DEFAULT_PRICE
  // Add slight variation per item so not every card shows identical price
  const seed = id.charCodeAt(id.length - 1) % 5
  return base + seed * 100
}

