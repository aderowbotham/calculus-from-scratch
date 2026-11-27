import { blocks } from '../content/blocks'
import { MILESTONES } from '../content/milestones'
import { isUnlocked, missingPrerequisites } from '../lib/blockLock'
import { resolveBlockTitle } from '../lib/text'
import type { LastPosition } from '../progress/lastPosition'
import type { LearnerState } from '../types'
import { StateBadge } from './StateBadge'

function groupByMilestone() {
  const groups: { title: string; blocks: typeof blocks }[] = []
  let milestoneIndex = 0
  let current: typeof blocks = []

  for (const block of blocks) {
    current.push(block)
    if (block.id === MILESTONES[milestoneIndex]?.lastBlockId) {
      groups.push({ title: MILESTONES[milestoneIndex].title, blocks: current })
      current = []
      milestoneIndex += 1
    }
  }
  if (current.length > 0) {
    groups.push({ title: MILESTONES[milestoneIndex]?.title ?? 'More', blocks: current })
  }
  return groups
}

export function BlockList({
  stateOf,
  onOpen,
  onRetakeDiagnostic,
  lastPosition,
  onContinue,
}: {
  stateOf: (blockId: string) => LearnerState
  onOpen: (blockId: string) => void
  onRetakeDiagnostic: () => void
  lastPosition: LastPosition | null
  onContinue: () => void
}) {
  const groups = groupByMilestone()

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        {lastPosition && (
          <button
            type="button"
            onClick={onContinue}
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
          >
            Continue where I left off: {resolveBlockTitle(lastPosition.blockId)}
          </button>
        )}
        <button type="button" onClick={onRetakeDiagnostic} className="text-sm text-primary underline">
          Retake the quick check
        </button>
      </div>
      {groups.map((group) => (
        <div key={group.title} className="mb-6">
          <h2 className="mb-3 font-serif text-lg font-semibold text-ink-soft">{group.title}</h2>
          <ul className="flex flex-col gap-3">
            {group.blocks.map((block) => {
              const unlocked = isUnlocked(block, stateOf)
              const missing = missingPrerequisites(block, stateOf)
              return (
                <li key={block.id} className="rounded-lg border border-border p-4">
                  <button
                    type="button"
                    onClick={() => onOpen(block.id)}
                    className="w-full text-left font-serif text-xl font-semibold text-ink"
                  >
                    {block.title}
                  </button>
                  <div className="mt-2 flex items-center justify-between">
                    <StateBadge state={stateOf(block.id)} />
                    {!unlocked && (
                      <span className="text-sm text-ink-soft">
                        Locked &ndash; needs: {missing.map((b) => b.title).join(', ')}
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
