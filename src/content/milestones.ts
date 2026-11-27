/** Milestone groupings for the block list, in block order. Each entry's
 * range runs from just after the previous entry's lastBlockId through to
 * and including its own lastBlockId. */
export interface Milestone {
  title: string
  lastBlockId: string
}

export const MILESTONES: Milestone[] = [
  { title: 'Foundations to the first derivative', lastBlockId: 'derivative-notation' },
  { title: 'Differentiation', lastBlockId: 'derivatives-of-sin-cos' },
  { title: 'Integration', lastBlockId: 'integration-applications' },
]
