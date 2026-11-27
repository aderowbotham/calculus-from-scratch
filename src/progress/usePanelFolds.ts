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

/** Forces the current block's milestone and sub-group open, on top of
 * whatever was already stored, without touching other panels' state. */
function withCurrentOpen(folds: PanelFolds, currentBlockId: string | null): PanelFolds {
  const location = currentBlockId ? findLocation(currentBlockId) : null
  if (!location) return folds
  return {
    milestones: { ...folds.milestones, [location.milestone.title]: true },
    subGroups: {
      ...folds.subGroups,
      [subGroupKey(location.milestone.title, location.subGroup.title)]: true,
    },
  }
}

/** Fold state for milestone/sub-group panels. On every load, the current
 * block's milestone and sub-group are opened (on a brand new, never
 * stored state, everything else starts folded); any other panel the
 * learner has manually opened or closed is remembered as it was. */
export function usePanelFolds(currentBlockId: string | null) {
  const [folds, setFolds] = useState<PanelFolds>(() =>
    withCurrentOpen(loadPanelFolds() ?? defaultFolds(currentBlockId), currentBlockId),
  )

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
