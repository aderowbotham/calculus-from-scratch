import { blocksById } from '../content/blocks'
import { plannedTitleById } from '../content/blockMap'

function titleFromId(id: string): string {
  return id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

/** The block's real title if it has been written, else its planned title from the block map. */
export function resolveBlockTitle(id: string): string {
  return blocksById[id]?.title ?? plannedTitleById[id] ?? titleFromId(id)
}
