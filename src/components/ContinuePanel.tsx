import { blocksById } from '../content/blocks'
import { findLocation } from '../content/milestones'
import { InlineMath } from './MathText'
import type { LastPosition } from '../progress/lastPosition'

export function ContinuePanel({
  lastPosition,
  onContinue,
}: {
  lastPosition: LastPosition
  onContinue: () => void
}) {
  const block = blocksById[lastPosition.blockId]
  if (!block) return null

  const location = findLocation(block.id)
  const metaParts = [location?.milestone.title, location?.subGroup.title, `Step ${lastPosition.stepIndex + 1} of ${block.steps.length}`].filter(
    Boolean,
  )

  return (
    <div className="mb-8 flex items-center justify-between gap-6 rounded-2xl bg-ink px-8 py-7 text-on-dark">
      <div>
        <p className="text-[13px] font-semibold tracking-[0.06em] text-on-dark-muted uppercase">
          Continue where you left off
        </p>
        <h2 className="mt-1 font-serif text-[28px] leading-[1.2] font-semibold text-on-dark">
          <InlineMath text={block.title} />
        </h2>
        <p className="mt-1 text-[15px] text-on-dark-muted">{metaParts.join(' · ')}</p>
      </div>
      <button
        type="button"
        onClick={onContinue}
        className="flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-[10px] bg-on-dark px-5 font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
      >
        Continue
        <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  )
}
