import { useEffect, useState } from 'react'
import { askWhy } from '../ai/tutor'
import type { Block, LearnerState, Step } from '../types'
import { BlockChip } from './BlockChip'
import { Exercises } from './Exercises'
import { MathText } from './MathText'
import { VideoEmbed } from './VideoEmbed'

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
      <MathText text={step.body} />
      {step.video && <VideoEmbed video={step.video} />}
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
    <div className="flex flex-1 gap-1" role="presentation">
      {Array.from({ length: total }, (_, i) => {
        if (i < currentIndex) {
          return <span key={i} className="h-1.5 flex-1 rounded-full bg-ink" />
        }
        if (i === currentIndex) {
          return <span key={i} className="h-1.5 flex-1 rounded-full border-2 border-primary" />
        }
        return <span key={i} className="h-1.5 flex-1 rounded-full border border-border" />
      })}
    </div>
  )
}

type WhyState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'done'; text: string }

export function StepViewer({
  block,
  initialIndex = 0,
  stateOf,
  onTakeMeBack,
  onIndexChange,
  apiKey,
  model,
  comfortableBlockTitles,
}: {
  block: Block
  initialIndex?: number
  stateOf: (blockId: string) => LearnerState
  onTakeMeBack?: (blockId: string) => void
  onIndexChange?: (index: number) => void
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [why, setWhy] = useState<WhyState>({ status: 'idle' })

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
    setWhy({ status: 'idle' })
  }

  function handleWhy() {
    if (why.status === 'done' || why.status === 'error') {
      setWhy({ status: 'idle' })
      return
    }
    setWhy({ status: 'loading' })
    askWhy(apiKey, model, {
      blockTitle: block.title,
      currentStep: current,
      previousSteps: steps.slice(0, currentIndex),
      comfortableBlockTitles,
    })
      .then((text) => setWhy({ status: 'done', text }))
      .catch((err) =>
        setWhy({ status: 'error', error: err instanceof Error ? err.message : 'Something went wrong.' }),
      )
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <ProgressStrip total={steps.length} currentIndex={currentIndex} />
        <span className="shrink-0 text-sm text-ink-soft">
          Step {currentIndex + 1} of {steps.length}
        </span>
      </div>

      {currentIndex > 0 && (
        <>
          <p className="mt-6 text-xs font-semibold tracking-wide text-ink-soft uppercase">So far</p>
          <ol className="mt-3 mb-6 flex flex-col gap-2">
            {steps.slice(0, currentIndex).map((step, i) => {
              const open = expanded.has(step.id)
              return (
                <li key={step.id} className="rounded-lg border border-border bg-white px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleExpand(step.id)}
                    aria-expanded={open}
                    className="flex w-full items-start gap-2 text-left text-sm text-ink-soft"
                  >
                    <span aria-hidden="true" className="mt-0.5">
                      {open ? '▾' : '▸'}
                    </span>
                    <span>
                      <span className="font-medium text-ink">Step {i + 1}:</span> {step.title}
                    </span>
                  </button>
                  {open && (
                    <div className="mt-2 pl-5">
                      <StepContent step={step} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </>
      )}

      <div className="mt-6 rounded-lg border border-border bg-white p-5">
        <p className="text-xs font-semibold tracking-wide text-primary uppercase">
          Step {currentIndex + 1}
        </p>
        <h3 className="mt-1 font-serif text-xl font-semibold text-ink">{current.title}</h3>

        <div className="mt-4">
          <StepContent step={current} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          {apiKey ? (
            <button
              type="button"
              onClick={handleWhy}
              className="rounded-md border border-ink px-4 py-2 font-medium text-ink"
            >
              Why?
            </button>
          ) : (
            <p className="text-sm text-ink-soft">Add API key to get further help</p>
          )}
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

        {why.status === 'loading' && <p className="mt-4 text-sm text-ink-soft">Asking the tutor...</p>}
        {why.status === 'error' && <p className="mt-4 text-sm text-ink-soft">{why.error}</p>}
        {why.status === 'done' && (
          <div className="mt-4 border-t border-border pt-4">
            <MathText text={why.text} />
          </div>
        )}
      </div>

      {!hasMore && (
        <Exercises
          exercises={block.exercises}
          apiKey={apiKey}
          model={model}
          comfortableBlockTitles={comfortableBlockTitles}
        />
      )}
    </div>
  )
}
