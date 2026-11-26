import type { Block } from '../../types'
import { expandingBrackets } from './expanding-brackets'
import { functionsAndFxNotation } from './functions-and-fx-notation'

export const blocks: Block[] = [expandingBrackets, functionsAndFxNotation]

export const blocksById: Record<string, Block> = Object.fromEntries(
  blocks.map((block) => [block.id, block]),
)
