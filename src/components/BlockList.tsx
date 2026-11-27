import { blocks } from '../content/blocks'
import { isUnlocked, missingPrerequisites } from '../lib/blockLock'
import type { LearnerState } from '../types'
import { StateBadge } from './StateBadge'

export function BlockList({
  stateOf,
  onOpen,
  onRetakeDiagnostic,
}: {
  stateOf: (blockId: string) => LearnerState
  onOpen: (blockId: string) => void
  onRetakeDiagnostic: () => void
}) {
  return (
    <div>
      <button type="button" onClick={onRetakeDiagnostic} className="mb-4 text-sm text-primary underline">
        Retake the quick check
      </button>
      <ul className="flex flex-col gap-3">
        {blocks.map((block) => {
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
  )
}
