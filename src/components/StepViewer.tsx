import { useState } from 'react'
import { blocksById } from '../content/blocks'
import { titleFromId } from '../lib/text'
import type { Block, LearnerState, Step } from '../types'
import { ExercisesPreview } from './ExercisesPreview'
import { MathText } from './MathText'

function usedBlockTitles(step: Step): string {
  if (step.uses.length === 0) return ''
  return step.uses.map((id) => blocksById[id]?.title ?? titleFromId(id)).join(', ')
}

function truncate(text: string, max = 70): string {
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text
}

function isStepComfortable(step: Step, stateOf: (blockId: string) => LearnerState): boolean {
  if (step.uses.length === 0) return false
  return step.uses.every((id) => stateOf(id) === 'comfortable')
}

function StepBody({ step }: { step: Step }) {
  return (
    <div>
      <p>
        <MathText text={step.body} />
      </p>
      {step.uses.length > 0 && (
        <p className="mt-2 text-sm text-ink-soft">Uses: {usedBlockTitles(step)}</p>
      )}
    </div>
  )
}

export function StepViewer({
  block,
  stateOf,
}: {
  block: Block
  stateOf: (blockId: string) => LearnerState
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const steps = block.steps
  const current = steps[currentIndex]
  const hasMore = currentIndex < steps.length - 1

  function toggleExpand(stepId: string) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(stepId)) {
        next.delete(stepId)
      } else {
        next.add(stepId)
      }
      return next
    })
  }

  return (
    <div>
      {currentIndex > 0 && (
        <ol className="mb-6 flex flex-col gap-2">
          {steps.slice(0, currentIndex).map((step) => {
            const comfortable = isStepComfortable(step, stateOf)
            const compact = comfortable && !expanded.has(step.id)
            return (
              <li key={step.id} className="border-l-2 border-border pl-3">
                {compact ? (
                  <button
                    type="button"
                    onClick={() => toggleExpand(step.id)}
                    className="text-left text-sm text-ink-soft"
                  >
                    {truncate(step.body)} <span className="text-primary underline">Expand</span>
                  </button>
                ) : (
                  <div>
                    <StepBody step={step} />
                    {comfortable && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(step.id)}
                        className="mt-1 text-sm text-primary underline"
                      >
                        Collapse
                      </button>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      )}

      <div className="rounded-lg border border-border p-4">
        <StepBody step={current} />
      </div>

      <div className="mt-4 flex justify-end">
        {hasMore ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => i + 1)}
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
          >
            Next
          </button>
        ) : (
          <p className="text-sm text-ink-soft">That is the end of the lesson steps.</p>
        )}
      </div>

      {!hasMore && <ExercisesPreview exercises={block.exercises} />}
    </div>
  )
}
