const STORAGE_KEY = 'calculus-from-scratch:panel-folds'

export interface PanelFolds {
  milestones: Record<string, boolean>
  subGroups: Record<string, boolean>
}

export function subGroupKey(milestoneTitle: string, subGroupTitle: string): string {
  return `${milestoneTitle}::${subGroupTitle}`
}

export function loadPanelFolds(): PanelFolds | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as PanelFolds
    if (typeof parsed.milestones !== 'object' || typeof parsed.subGroups !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function savePanelFolds(folds: PanelFolds): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(folds))
}
