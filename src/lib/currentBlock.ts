import { blocks, blocksById } from '../content/blocks'
import type { LearnerState } from '../types'
import { isUnlocked } from './blockLock'

/** The block to treat as "current": where you left off (only if that
 * block is still unlocked), else the next unlocked block that isn't
 * comfortable yet, else the very first block. A block can go from
 * unlocked back to locked if a prerequisite is unticked, so the stored
 * last position is never trusted blindly. */
export function resolveCurrentBlockId(
  lastPositionBlockId: string | null,
  stateOf: (blockId: string) => LearnerState,
): string | null {
  if (lastPositionBlockId) {
    const block = blocksById[lastPositionBlockId]
    if (block && isUnlocked(block, stateOf)) return lastPositionBlockId
  }
  const next = blocks.find((b) => stateOf(b.id) !== 'comfortable' && isUnlocked(b, stateOf))
  if (next) return next.id
  return blocks[0]?.id ?? null
}
