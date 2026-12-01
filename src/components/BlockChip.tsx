import { blocksById } from '../content/blocks'
import { resolveBlockTitle } from '../lib/text'
import type { LearnerState } from '../types'
import { InlineMath } from './MathText'
import { StateIcon, STATE_TEXT } from './StateIcon'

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
  const title = resolveBlockTitle(blockId)
  const state = stateOf(blockId)

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-[14px] text-muted-2">
      <StateIcon state={state} size={15} />
      <span className="font-medium text-ink">
        <InlineMath text={title} />
      </span>
      <span>{STATE_TEXT[state]}</span>
      {block && onTakeMeBack && (
        <button
          type="button"
          onClick={() => onTakeMeBack(blockId)}
          className="cursor-pointer text-action hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        >
          Take me back
        </button>
      )}
    </span>
  )
}
