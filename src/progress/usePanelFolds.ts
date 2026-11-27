import { useEffect, useState } from 'react'
import { findLocation, MILESTONES } from '../content/milestones'
import { loadPanelFolds, savePanelFolds, subGroupKey, type PanelFolds } from './panelFolds'

function defaultFolds(currentBlockId: string | null): PanelFolds {
  const location = currentBlockId ? findLocation(currentBlockId) : null
  const milestones: Record<string, boolean> = {}
  const subGroups: Record<string, boolean> = {}

  for (const milestone of MILESTONES) {
    milestones[milestone.title] = location?.milestone.title === milestone.title
    for (const subGroup of milestone.subGroups) {
      subGroups[subGroupKey(milestone.title, subGroup.title)] =
        location?.milestone.title === milestone.title && location.subGroup.title === subGroup.title
    }
  }
  return { milestones, subGroups }
}

/** Fold state for milestone/sub-group panels. Defaults to opening the
 * current block's location on first load (no stored state yet); every
 * toggle after that is persisted and remembered. */
export function usePanelFolds(currentBlockId: string | null) {
  const [folds, setFolds] = useState<PanelFolds>(() => loadPanelFolds() ?? defaultFolds(currentBlockId))

  useEffect(() => {
    savePanelFolds(folds)
  }, [folds])

  function toggleMilestone(title: string) {
    setFolds((prev) => ({ ...prev, milestones: { ...prev.milestones, [title]: !prev.milestones[title] } }))
  }

  function toggleSubGroup(milestoneTitle: string, subGroupTitle: string) {
    const key = subGroupKey(milestoneTitle, subGroupTitle)
    setFolds((prev) => ({ ...prev, subGroups: { ...prev.subGroups, [key]: !prev.subGroups[key] } }))
  }

  return {
    isMilestoneOpen: (title: string) => folds.milestones[title] ?? false,
    isSubGroupOpen: (milestoneTitle: string, subGroupTitle: string) =>
      folds.subGroups[subGroupKey(milestoneTitle, subGroupTitle)] ?? false,
    toggleMilestone,
    toggleSubGroup,
  }
}
