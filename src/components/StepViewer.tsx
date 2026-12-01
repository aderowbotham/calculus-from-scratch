import { useEffect, useState } from 'react'
import { askWhy, continueTutorChat, type TutorMessage } from '../ai/tutor'
import type { Block, LearnerState, Step } from '../types'
import { BlockChip } from './BlockChip'
import { ChevronIcon } from './ChevronIcon'
import { Exercises } from './Exercises'
import { InlineMath, MathText } from './MathText'
import { ProgressStrip } from './ProgressStrip'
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

type WhyState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'chatting'; messages: TutorMessage[]; sending: boolean; sendError: string | null }

function TutorPanel({
  state,
  replyText,
  onReplyTextChange,
  onSend,
}: {
  state: Extract<WhyState, { status: 'chatting' }>
  replyText: string
  onReplyTextChange: (text: string) => void
  onSend: () => void
}) {
  return (
    <div className="mt-4 rounded-[10px] border border-border bg-surface-sunken p-4">
      <p className="text-[13px] font-semibold tracking-[0.06em] text-ink-2 uppercase">Tutor</p>
      <div className="mt-2 flex flex-col gap-4">
        {state.messages.map((message, i) => (
          <div key={i}>
            {message.role === 'user' && <p className="mb-1 text-[13px] font-semibold text-muted-2">You asked</p>}
            <div className="text-[16px] leading-[1.6] text-ink">
              <MathText text={message.text} />
            </div>
          </div>
        ))}
        {state.sending && <p className="text-[14px] text-muted-2">Asking the tutor...</p>}
        {state.sendError && <p className="text-[14px] text-muted-2">{state.sendError}</p>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSend()
        }}
        className="mt-4 flex gap-2 border-t border-border-soft pt-4"
      >
        <input
          type="text"
          value={replyText}
          onChange={(e) => onReplyTextChange(e.target.value)}
          placeholder="Ask a follow-up..."
          className="h-11 flex-1 rounded-[10px] border border-border bg-surface px-3 text-[15px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        />
        <button
          type="submit"
          disabled={state.sending || !replyText.trim()}
          className="h-11 shrink-0 cursor-pointer rounded-[10px] bg-action px-4 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export function StepViewer({
  block,
  initialIndex = 0,
  stateOf,
  onTakeMeBack,
  onIndexChange,
  apiKey,
  model,
  comfortableBlockTitles,
  onMarkComfortable,
  nextBlockTitle,
  onOpenNext,
}: {
  block: Block
  initialIndex?: number
  stateOf: (blockId: string) => LearnerState
  onTakeMeBack?: (blockId: string) => void
  onIndexChange?: (index: number) => void
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
  onMarkComfortable: () => void
  nextBlockTitle: string | null
  onOpenNext: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [why, setWhy] = useState<WhyState>({ status: 'idle' })
  const [replyText, setReplyText] = useState('')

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
    setReplyText('')
  }

  function handleWhy() {
    if (why.status === 'chatting' || why.status === 'error') {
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
      .then((text) =>
        setWhy({ status: 'chatting', messages: [{ role: 'assistant', text }], sending: false, sendError: null }),
      )
      .catch((err) =>
        setWhy({ status: 'error', error: err instanceof Error ? err.message : 'Something went wrong.' }),
      )
  }

  function handleSendReply() {
    if (why.status !== 'chatting' || !replyText.trim()) return
    const messages = [...why.messages, { role: 'user' as const, text: replyText.trim() }]
    setWhy({ status: 'chatting', messages, sending: true, sendError: null })
    setReplyText('')
    continueTutorChat(apiKey, model, why.messages, replyText.trim())
      .then((text) =>
        setWhy({
          status: 'chatting',
          messages: [...messages, { role: 'assistant', text }],
          sending: false,
          sendError: null,
        }),
      )
      .catch((err) =>
        setWhy({
          status: 'chatting',
          messages,
          sending: false,
          sendError: err instanceof Error ? err.message : 'Something went wrong.',
        }),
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
                      <span className="font-medium text-ink">Step {i + 1}:</span>{' '}
                      <InlineMath text={step.title} />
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
        <h3 className="mt-1 font-serif text-[28px] leading-[1.25] font-semibold text-ink">
          <InlineMath text={current.title} />
        </h3>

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
        {why.status === 'chatting' && (
          <TutorPanel state={why} replyText={replyText} onReplyTextChange={setReplyText} onSend={handleSendReply} />
        )}
      </div>

      {!hasMore && (
        <Exercises
          exercises={block.exercises}
          apiKey={apiKey}
          model={model}
          comfortableBlockTitles={comfortableBlockTitles}
          onMarkComfortable={onMarkComfortable}
          nextBlockTitle={nextBlockTitle}
          onOpenNext={onOpenNext}
        />
      )}
    </div>
  )
}
