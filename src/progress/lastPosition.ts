const STORAGE_KEY = 'calculus-from-scratch:last-position'

export interface LastPosition {
  blockId: string
  stepIndex: number
}

export function loadLastPosition(): LastPosition | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as LastPosition
    if (typeof parsed.blockId !== 'string' || typeof parsed.stepIndex !== 'number') return null
    return parsed
  } catch {
    return null
  }
}

export function saveLastPosition(position: LastPosition): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(position))
}
