import { blocks } from '../content/blocks'
import { MILESTONES } from '../content/milestones'
import { resolveCurrentBlockId } from '../lib/currentBlock'
import type { LastPosition } from '../progress/lastPosition'
import { usePanelFolds } from '../progress/usePanelFolds'
import type { LearnerState } from '../types'
import { ContinuePanel } from './ContinuePanel'
import { MilestonePanel } from './MilestonePanel'

const BLOCK_NUMBER_BY_ID = new Map(blocks.map((block, i) => [block.id, i + 1]))

export function BlockList({
  stateOf,
  onOpen,
  lastPosition,
  onContinue,
}: {
  stateOf: (blockId: string) => LearnerState
  onOpen: (blockId: string) => void
  lastPosition: LastPosition | null
  onContinue: (position: LastPosition) => void
}) {
  const currentBlockId = resolveCurrentBlockId(lastPosition?.blockId ?? null, stateOf)
  const { isMilestoneOpen, isSubGroupOpen, toggleMilestone, toggleSubGroup } = usePanelFolds(currentBlockId)

  // resolveCurrentBlockId only falls back away from lastPosition.blockId
  // when that block is no longer unlocked (e.g. a prerequisite was
  // unticked after it was visited), so this never offers a locked block.
  const continuePosition: LastPosition | null = lastPosition
    ? lastPosition.blockId === currentBlockId
      ? lastPosition
      : currentBlockId
        ? { blockId: currentBlockId, stepIndex: 0 }
        : null
    : null

  return (
    <div>
      {continuePosition && <ContinuePanel lastPosition={continuePosition} onContinue={() => onContinue(continuePosition)} />}
      {MILESTONES.map((milestone, i) => (
        <MilestonePanel
          key={milestone.title}
          milestone={milestone}
          number={i + 1}
          isOpen={isMilestoneOpen(milestone.title)}
          onToggle={() => toggleMilestone(milestone.title)}
          isSubGroupOpen={(subGroupTitle) => isSubGroupOpen(milestone.title, subGroupTitle)}
          onToggleSubGroup={(subGroupTitle) => toggleSubGroup(milestone.title, subGroupTitle)}
          stateOf={stateOf}
          blockNumberById={BLOCK_NUMBER_BY_ID}
          currentBlockId={currentBlockId}
          onOpen={onOpen}
          onOpenPrereq={onOpen}
        />
      ))}
    </div>
  )
}
