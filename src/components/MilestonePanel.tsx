import type { SubGroup, Milestone } from '../content/milestones'
import { blocksById } from '../content/blocks'
import { isUnlocked, missingPrerequisites } from '../lib/blockLock'
import { resolveBlockTitle } from '../lib/text'
import type { LearnerState } from '../types'
import { BlockRow } from './BlockRow'

function Chevron({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="inline-block w-3 shrink-0 text-center text-ink-2">
      {open ? '▾' : '▸'}
    </span>
  )
}

function SubGroupPanel({
  subGroup,
  open,
  onToggle,
  stateOf,
  blockNumberById,
  currentBlockId,
  onOpen,
  onOpenPrereq,
}: {
  subGroup: SubGroup
  open: boolean
  onToggle: () => void
  stateOf: (blockId: string) => LearnerState
  blockNumberById: Map<string, number>
  currentBlockId: string | null
  onOpen: (blockId: string) => void
  onOpenPrereq: (blockId: string) => void
}) {
  const comfortableCount = subGroup.blockIds.filter((id) => stateOf(id) === 'comfortable').length

  return (
    <div className="border-t border-border">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[44px] w-full cursor-pointer items-center gap-2 bg-surface-sunken px-5 py-2.5 text-left hover:bg-border-soft focus-visible:relative focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-action"
      >
        <Chevron open={open} />
        <span className="flex-1 text-[13px] font-semibold tracking-[0.06em] text-ink-2 uppercase">
          {subGroup.title}
        </span>
        <span className="text-[13px] text-muted-2">
          {comfortableCount} of {subGroup.blockIds.length}
        </span>
      </button>
      {open && (
        <div>
          {subGroup.blockIds.map((id) => {
            const block = blocksById[id]
            const unlocked = block ? isUnlocked(block, stateOf) : false
            const missing = block ? missingPrerequisites(block, stateOf) : []
            return (
              <BlockRow
                key={id}
                number={blockNumberById.get(id) ?? 0}
                title={resolveBlockTitle(id)}
                state={stateOf(id)}
                unlocked={unlocked}
                missing={missing}
                isCurrent={id === currentBlockId}
                onOpen={() => onOpen(id)}
                onOpenPrereq={onOpenPrereq}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

export function MilestonePanel({
  milestone,
  number,
  isOpen,
  onToggle,
  isSubGroupOpen,
  onToggleSubGroup,
  stateOf,
  blockNumberById,
  currentBlockId,
  onOpen,
  onOpenPrereq,
}: {
  milestone: Milestone
  number: number
  isOpen: boolean
  onToggle: () => void
  isSubGroupOpen: (subGroupTitle: string) => boolean
  onToggleSubGroup: (subGroupTitle: string) => void
  stateOf: (blockId: string) => LearnerState
  blockNumberById: Map<string, number>
  currentBlockId: string | null
  onOpen: (blockId: string) => void
  onOpenPrereq: (blockId: string) => void
}) {
  const allBlockIds = milestone.subGroups.flatMap((g) => g.blockIds)
  const comfortableCount = allBlockIds.filter((id) => stateOf(id) === 'comfortable').length
  const fraction = allBlockIds.length > 0 ? comfortableCount / allBlockIds.length : 0

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[44px] w-full cursor-pointer items-center gap-4 px-6 py-5 text-left hover:bg-surface-sunken focus-visible:relative focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-action"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-ink font-serif text-lg font-semibold text-on-dark">
          {number}
        </span>
        <span className="flex-1 font-serif text-[22px] font-semibold text-ink">{milestone.title}</span>
        <span className="hidden items-center gap-2 sm:flex">
          <span className="h-1.5 w-40 overflow-hidden rounded-full bg-border">
            <span className="block h-full rounded-full bg-ink" style={{ width: `${fraction * 100}%` }} />
          </span>
          <span className="text-[13px] whitespace-nowrap text-muted-2">
            {comfortableCount} of {allBlockIds.length} comfortable
          </span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-ink-2">
          {isOpen ? '▾' : '▸'}
        </span>
      </button>
      {isOpen && (
        <div>
          {milestone.subGroups.map((subGroup) => (
            <SubGroupPanel
              key={subGroup.title}
              subGroup={subGroup}
              open={isSubGroupOpen(subGroup.title)}
              onToggle={() => onToggleSubGroup(subGroup.title)}
              stateOf={stateOf}
              blockNumberById={blockNumberById}
              currentBlockId={currentBlockId}
              onOpen={onOpen}
              onOpenPrereq={onOpenPrereq}
            />
          ))}
        </div>
      )}
    </div>
  )
}
