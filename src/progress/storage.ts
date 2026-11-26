import type { LearnerState } from '../types'

const STORAGE_KEY = 'calculus-from-scratch:progress'
const CURRENT_VERSION = 1

export interface ProgressData {
  version: number
  blockStates: Record<string, LearnerState>
}

function emptyProgress(): ProgressData {
  return { version: CURRENT_VERSION, blockStates: {} }
}

export function loadProgress(): ProgressData {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return emptyProgress()
  try {
    const parsed = JSON.parse(raw) as ProgressData
    if (parsed.version !== CURRENT_VERSION || typeof parsed.blockStates !== 'object') {
      return emptyProgress()
    }
    return parsed
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(data: ProgressData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getBlockState(data: ProgressData, blockId: string): LearnerState {
  return data.blockStates[blockId] ?? 'not-started'
}

export function withBlockState(
  data: ProgressData,
  blockId: string,
  state: LearnerState,
): ProgressData {
  return { ...data, blockStates: { ...data.blockStates, [blockId]: state } }
}

export function exportProgress(data: ProgressData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'calculus-from-scratch-progress.json'
  a.click()
  URL.revokeObjectURL(url)
}

export async function importProgress(file: File): Promise<ProgressData> {
  const text = await file.text()
  const parsed = JSON.parse(text) as ProgressData
  if (parsed.version !== CURRENT_VERSION || typeof parsed.blockStates !== 'object') {
    throw new Error('This file is not a recognised progress export.')
  }
  return parsed
}
