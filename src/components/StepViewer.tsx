import { useEffect, useState } from 'react'
import type { Block, LearnerState, Step } from '../types'
import { BlockChip } from './BlockChip'
import { ExercisesPreview } from './ExercisesPreview'
import { MathText } from './MathText'

function StepContent({
  step,
  stateOf,
  onTakeMeBack,
}: {
  step: Step
  stateOf: (blockId: string) => LearnerState
  onTakeMeBack?: (blockId: string) => void
}) {
  return (
    <div>
      <p>
        <MathText text={step.body} />
      </p>
      {step.uses.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {step.uses.map((id) => (
            <BlockChip key={id} blockId={id} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
          ))}
        </div>
      )}
    </div>
  )
}

function ProgressStrip({ total, currentIndex }: { total: number; currentIndex: number }) {
  return (
    <div className="mt-3 flex gap-1" role="presentation">
      {Array.from({ length: total }, (_, i) => {
        if (i < currentIndex) {
          return <span key={i} className="h-1.5 flex-1 rounded-full bg-ink" />
        }
        if (i === currentIndex) {
          return <span key={i} className="h-1.5 flex-1 rounded-full border-2 border-ink" />
        }
        return <span key={i} className="h-1.5 flex-1 rounded-full border border-border" />
      })}
    </div>
  )
}

export function StepViewer({
  block,
  initialIndex = 0,
  stateOf,
  onTakeMeBack,
  onIndexChange,
}: {
  block: Block
  initialIndex?: number
  stateOf: (blockId: string) => LearnerState
  onTakeMeBack?: (blockId: string) => void
  onIndexChange?: (index: number) => void
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [showWhy, setShowWhy] = useState(false)

  useEffect(() => {
    onIndexChange?.(currentIndex)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex])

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

  function goNext() {
    setCurrentIndex((i) => i + 1)
    setShowWhy(false)
  }

  return (
    <div>
      {currentIndex > 0 && (
        <ol className="mb-6 flex flex-col gap-1">
          {steps.slice(0, currentIndex).map((step, i) => {
            const open = expanded.has(step.id)
            return (
              <li key={step.id} className="border-l-2 border-border pl-3">
                <button
                  type="button"
                  onClick={() => toggleExpand(step.id)}
                  aria-expanded={open}
                  className="flex w-full items-start gap-2 py-1 text-left text-sm text-ink-soft"
                >
                  <span aria-hidden="true" className="mt-0.5">
                    {open ? '▾' : '▸'}
                  </span>
                  <span>
                    <span className="font-medium text-ink">Step {i + 1}:</span> {step.title}
                  </span>
                </button>
                {open && (
                  <div className="mt-1 pl-5">
                    <StepContent step={step} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      )}

      <p className="text-sm text-ink-soft">
        Step {currentIndex + 1} of {steps.length}
      </p>
      <h3 className="mt-1 font-serif text-xl font-semibold text-ink">{current.title}</h3>
      <ProgressStrip total={steps.length} currentIndex={currentIndex} />

      <div className="mt-4 rounded-lg border border-border bg-white p-5">
        <StepContent step={current} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowWhy((v) => !v)}
            className="rounded-md border border-ink px-4 py-2 font-medium text-ink"
          >
            Why?
          </button>
          {hasMore ? (
            <button
              type="button"
              onClick={goNext}
              className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
            >
              Next step
            </button>
          ) : (
            <p className="text-sm text-ink-soft">That is the end of the lesson steps.</p>
          )}
        </div>

        {showWhy && (
          <p className="mt-4 text-sm text-ink-soft">
            The AI tutor is not connected yet. Add an API key in Settings to use this.
          </p>
        )}
      </div>

      {!hasMore && <ExercisesPreview exercises={block.exercises} />}
    </div>
  )
}
