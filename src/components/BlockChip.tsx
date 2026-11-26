import { blocksById } from '../content/blocks'
import { titleFromId } from '../lib/text'
import type { LearnerState } from '../types'
import { STATE_LABELS } from './StateBadge'

export function BlockChip({
  blockId,
  stateOf,
  onTakeMeBack,
}: {
  blockId: string
  stateOf: (blockId: string) => LearnerState
  onTakeMeBack?: (blockId: string) => void
}) {
  const block = blocksById[blockId]
  const title = block?.title ?? titleFromId(blockId)
  const state = stateOf(blockId)
  const { icon, text } = STATE_LABELS[state]

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-ink-soft">
      <span aria-hidden="true">{icon}</span>
      <span className="text-ink">{title}</span>
      <span>{text}</span>
      {block && onTakeMeBack && (
        <button
          type="button"
          onClick={() => onTakeMeBack(blockId)}
          className="text-primary underline"
        >
          Take me back
        </button>
      )}
    </span>
  )
}
