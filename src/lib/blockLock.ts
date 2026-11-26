import { blocksById } from '../content/blocks'
import type { Block, LearnerState } from '../types'
import { titleFromId } from './text'

export interface MissingPrerequisite {
  id: string
  title: string
}

export function missingPrerequisites(
  block: Block,
  stateOf: (blockId: string) => LearnerState,
): MissingPrerequisite[] {
  return block.prerequisites
    .filter((id) => stateOf(id) !== 'comfortable')
    .map((id) => ({ id, title: blocksById[id]?.title ?? titleFromId(id) }))
}

export function isUnlocked(block: Block, stateOf: (blockId: string) => LearnerState): boolean {
  return missingPrerequisites(block, stateOf).length === 0
}
