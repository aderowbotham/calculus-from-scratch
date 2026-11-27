import { useEffect, useState } from 'react'
import { askWhy } from '../ai/tutor'
import type { Block, LearnerState, Step } from '../types'
import { BlockChip } from './BlockChip'
import { ChevronIcon } from './ChevronIcon'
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
    <div className="flex flex-wrap gap-1.5" role="presentation">
      {Array.from({ length: total }, (_, i) => {
        if (i < currentIndex) {
          return <span key={i} className="h-2 w-7 rounded-[2px] bg-ink" />
        }
        if (i === currentIndex) {
          return <span key={i} className="h-2 w-7 rounded-[2px] border-2 border-action" />
        }
        return <span key={i} className="h-2 w-7 rounded-[2px] border border-[#A8A8A2]" />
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
        <span className="shrink-0 text-[13px] text-muted-2">
          Step {currentIndex + 1} of {steps.length}
        </span>
      </div>

      {currentIndex > 0 && (
        <>
          <p className="mt-6 text-[13px] font-semibold tracking-[0.06em] text-muted uppercase">So far</p>
          <ol className="mt-3 mb-6 flex flex-col gap-2">
            {steps.slice(0, currentIndex).map((step, i) => {
              const open = expanded.has(step.id)
              return (
                <li key={step.id} className="rounded-lg border border-border bg-surface px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => toggleExpand(step.id)}
                    aria-expanded={open}
                    className="flex min-h-[44px] w-full cursor-pointer items-center gap-2 text-left text-[15px] text-muted-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                  >
                    <ChevronIcon open={open} />
                    <span>
                      <span className="font-medium text-ink">Step {i + 1}:</span> {step.title}
                    </span>
                  </button>
                  {open && (
                    <div className="mt-2 pl-6">
                      <StepContent step={step} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </>
      )}

      <div className="mt-6 rounded-[14px] bg-surface p-8 shadow-step-card">
        <p className="text-[13px] font-semibold tracking-[0.06em] text-action uppercase">Step {currentIndex + 1}</p>
        <h3 className="mt-1 font-serif text-[28px] leading-[1.25] font-semibold text-ink">{current.title}</h3>

        <div className="mt-4 text-[18px] leading-[1.6] text-ink">
          <StepContent step={current} stateOf={stateOf} onTakeMeBack={onTakeMeBack} />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border-soft pt-6">
          {apiKey ? (
            <button
              type="button"
              onClick={handleWhy}
              className="flex h-12 cursor-pointer items-center gap-2 rounded-[10px] border-[1.5px] border-ink bg-surface px-5 font-medium text-ink hover:bg-surface-sunken focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              <span aria-hidden="true">?</span>
              Why?
            </button>
          ) : (
            <p className="text-[14px] text-muted-2">Add API key to get further help</p>
          )}
          {hasMore ? (
            <button
              type="button"
              onClick={goNext}
              className="flex h-12 cursor-pointer items-center gap-2 rounded-[10px] bg-action px-5 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Next step
              <span aria-hidden="true">&rarr;</span>
            </button>
          ) : (
            <p className="text-[14px] text-muted-2">That is the end of the lesson steps.</p>
          )}
        </div>

        {why.status === 'loading' && <p className="mt-4 text-[14px] text-muted-2">Asking the tutor...</p>}
        {why.status === 'error' && <p className="mt-4 text-[14px] text-muted-2">{why.error}</p>}
        {why.status === 'done' && (
          <div className="mt-4 border-t border-border-soft pt-4">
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
