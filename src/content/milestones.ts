import { BLOCK_MAP } from './blockMap'

export interface SubGroup {
  title: string
  blockIds: string[]
}

export interface Milestone {
  title: string
  subGroups: SubGroup[]
}

/** Block ids by 1-indexed position in BLOCK_MAP, inclusive of both ends. */
function ids(start: number, end: number): string[] {
  return BLOCK_MAP.slice(start - 1, end).map((b) => b.id)
}

export const MILESTONES: Milestone[] = [
  {
    title: 'Foundations to the first derivative',
    subGroups: [
      { title: 'Algebra toolkit', blockIds: ids(1, 8) },
      { title: 'Functions and graphs', blockIds: ids(9, 14) },
      { title: 'Limits and the derivative', blockIds: ids(15, 20) },
    ],
  },
  {
    title: 'Differentiation',
    subGroups: [
      { title: 'Differentiation rules', blockIds: ids(21, 24) },
      { title: 'Using the derivative', blockIds: ids(25, 30) },
      { title: 'Combining functions', blockIds: ids(31, 34) },
      { title: 'Exponentials, logs and trig', blockIds: ids(35, 38) },
    ],
  },
  {
    title: 'Integration',
    subGroups: [
      { title: 'Building the integral', blockIds: ids(39, 41) },
      { title: 'Antiderivatives and the Fundamental Theorem', blockIds: ids(42, 46) },
      { title: 'Areas', blockIds: ids(47, 48) },
      { title: 'Techniques and applications', blockIds: ids(49, 52) },
    ],
  },
]

export function findLocation(blockId: string): { milestone: Milestone; subGroup: SubGroup } | null {
  for (const milestone of MILESTONES) {
    for (const subGroup of milestone.subGroups) {
      if (subGroup.blockIds.includes(blockId)) return { milestone, subGroup }
    }
  }
  return null
}
