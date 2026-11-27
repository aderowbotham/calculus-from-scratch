import { blocks } from '../content/blocks'
import type { LearnerState } from '../types'
import { isUnlocked } from './blockLock'

/** The block to treat as "current": where you left off, else the next
 * unlocked block that isn't comfortable yet, else the very first block. */
export function resolveCurrentBlockId(
  lastPositionBlockId: string | null,
  stateOf: (blockId: string) => LearnerState,
): string | null {
  if (lastPositionBlockId) return lastPositionBlockId
  const next = blocks.find((b) => stateOf(b.id) !== 'comfortable' && isUnlocked(b, stateOf))
  if (next) return next.id
  return blocks[0]?.id ?? null
}
