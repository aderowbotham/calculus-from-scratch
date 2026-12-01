import { useRef, useState } from 'react'
import { askWhereWrong } from '../ai/tutor'
import { checkAnswer } from '../lib/answerCheck'
import type { Exercise } from '../types'
import { MathField, type MathFieldHandle } from './MathField'
import { InlineMath, MathText } from './MathText'
import { ProgressStrip } from './ProgressStrip'

const HELPER_BUTTONS = [
  { label: 'x²', latex: 'x^2' },
  { label: 'a/b', latex: '\\frac{}{}' },
  { label: '√', latex: '\\sqrt{}' },
  { label: '()', latex: '()' },
]

type WhyState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'done'; text: string }

function AiNote({ state }: { state: WhyState }) {
  if (state.status === 'idle') return null
  if (state.status === 'loading') {
    return <p className="mt-2 text-[14px] text-muted-2">Asking the tutor...</p>
  }
  if (state.status === 'error') {
    return (
      <p className="mt-2 text-[14px] text-muted-2">
        {state.error === 'no-key'
          ? 'The AI tutor is not connected yet. Add an API key in Settings to use this.'
          : state.error}
      </p>
    )
  }
  return (
    <div className="mt-2 border-t border-border-soft pt-2">
      <MathText text={state.text} />
    </div>
  )
}

function WorkedSolution({ steps }: { steps: string[] }) {
  const [index, setIndex] = useState(0)
  return (
    <div className="mt-3 border-t border-border-soft pt-3">
      {steps.slice(0, index + 1).map((text, i) => (
        <div key={i} className="mt-2">
          <MathText text={text} />
        </div>
      ))}
      {index < steps.length - 1 && (
        <button
          type="button"
          onClick={() => setIndex((i) => i + 1)}
          className="mt-2 h-10 cursor-pointer rounded-[10px] bg-action px-4 text-[14px] font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        >
          Next step
        </button>
      )}
    </div>
  )
}

function ExerciseCard({
  exercise,
  apiKey,
  model,
  comfortableBlockTitles,
  isLast,
  onNext,
  onMarkComfortable,
  nextBlockTitle,
  onOpenNext,
}: {
  exercise: Exercise
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
  isLast: boolean
  onNext: () => void
  onMarkComfortable: () => void
  nextBlockTitle: string | null
  onOpenNext: () => void
}) {
  const [answerLatex, setAnswerLatex] = useState('')
  const [status, setStatus] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered')
  const [showWorkedSolution, setShowWorkedSolution] = useState(false)
  const [whereWrong, setWhereWrong] = useState<WhyState>({ status: 'idle' })
  const [markedComfortable, setMarkedComfortable] = useState(false)
  const fieldRef = useRef<MathFieldHandle>(null)

  function handleCheck() {
    setStatus(checkAnswer(answerLatex, exercise.answer) ? 'correct' : 'incorrect')
  }

  function handleTryAgain() {
    setStatus('unanswered')
    setShowWorkedSolution(false)
    setWhereWrong({ status: 'idle' })
    setAnswerLatex('')
    fieldRef.current?.setValue('')
  }

  function handleWhereWrong() {
    if (whereWrong.status === 'done' || whereWrong.status === 'error') {
      setWhereWrong({ status: 'idle' })
      return
    }
    if (!apiKey) {
      setWhereWrong({ status: 'error', error: 'no-key' })
      return
    }
    setWhereWrong({ status: 'loading' })
    askWhereWrong(apiKey, model, {
      prompt: exercise.prompt,
      correctAnswer: exercise.answer,
      learnerAnswer: answerLatex,
      comfortableBlockTitles,
    })
      .then((text) => setWhereWrong({ status: 'done', text }))
      .catch((err) =>
        setWhereWrong({
          status: 'error',
          error: err instanceof Error ? err.message : 'Something went wrong.',
        }),
      )
  }

  function handleMarkComfortableClick() {
    onMarkComfortable()
    setMarkedComfortable(true)
  }

  const answered = status !== 'unanswered'

  return (
    <div className="rounded-[14px] bg-surface p-8 shadow-step-card">
      <div className="text-[18px] leading-[1.6] text-ink">
        <MathText text={exercise.prompt} />
      </div>

      <div className="mt-3">
        <MathField
          ref={fieldRef}
          onChange={setAnswerLatex}
          onEnter={status === 'unanswered' ? handleCheck : undefined}
        />
      </div>

      <div className="mt-2 flex gap-2">
        {HELPER_BUTTONS.map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => fieldRef.current?.insert(btn.latex)}
            className="h-9 cursor-pointer rounded-md border border-border px-2.5 text-[14px] text-ink hover:bg-surface-sunken focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {status === 'unanswered' && (
        <button
          type="button"
          onClick={handleCheck}
          className="mt-4 h-12 cursor-pointer rounded-[10px] bg-action px-5 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        >
          Check
        </button>
      )}

      {status === 'correct' && <p className="mt-4 text-[16px] text-ink">Correct.</p>}

      {status === 'incorrect' && (
        <div className="mt-4">
          <p className="text-[16px] text-ink">That is not right yet.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleTryAgain}
              className="h-10 cursor-pointer rounded-[10px] bg-action px-4 text-[14px] font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={handleWhereWrong}
              className="h-10 cursor-pointer rounded-[10px] border-[1.5px] border-ink px-4 text-[14px] font-medium text-ink hover:bg-surface-sunken focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Show me where I went wrong
            </button>
            <button
              type="button"
              onClick={() => setShowWorkedSolution(true)}
              className="h-10 cursor-pointer rounded-[10px] border-[1.5px] border-ink px-4 text-[14px] font-medium text-ink hover:bg-surface-sunken focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Show worked solution
            </button>
          </div>

          <AiNote state={whereWrong} />

          {showWorkedSolution && <WorkedSolution steps={exercise.workedSolution} />}
        </div>
      )}

      {answered && !markedComfortable && (
        <div className="mt-6 flex justify-end border-t border-border-soft pt-6">
          {isLast ? (
            <button
              type="button"
              onClick={handleMarkComfortableClick}
              className="h-12 cursor-pointer rounded-[10px] bg-action px-5 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              I'm comfortable with this block
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="flex h-12 cursor-pointer items-center gap-2 rounded-[10px] bg-action px-5 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Next exercise
              <span aria-hidden="true">&rarr;</span>
            </button>
          )}
        </div>
      )}

      {markedComfortable && (
        <div className="mt-6 border-t border-border-soft pt-6">
          <p className="text-[16px] font-medium text-ink">Marked comfortable. Nice work.</p>
          {nextBlockTitle ? (
            <button
              type="button"
              onClick={onOpenNext}
              className="mt-3 flex h-12 cursor-pointer items-center gap-2 rounded-[10px] bg-action px-5 font-medium text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              Continue to <InlineMath text={nextBlockTitle} />
              <span aria-hidden="true">&rarr;</span>
            </button>
          ) : (
            <p className="mt-2 text-[14px] text-muted-2">That is every unlocked block for now.</p>
          )}
        </div>
      )}
    </div>
  )
}

export function Exercises({
  exercises,
  apiKey,
  model,
  comfortableBlockTitles,
  onMarkComfortable,
  nextBlockTitle,
  onOpenNext,
}: {
  exercises: Exercise[]
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
  onMarkComfortable: () => void
  nextBlockTitle: string | null
  onOpenNext: () => void
}) {
  const [index, setIndex] = useState(0)

  if (exercises.length === 0) return null

  const exercise = exercises[index]
  const isLast = index === exercises.length - 1

  return (
    <div className="mt-8">
      <h3 className="font-serif text-[22px] font-semibold text-ink">Exercises</h3>
      <div className="mt-3 flex items-center gap-3">
        <ProgressStrip total={exercises.length} currentIndex={index} />
        <span className="shrink-0 text-[13px] text-muted-2">
          Exercise {index + 1} of {exercises.length}
        </span>
      </div>
      <div className="mt-4">
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          apiKey={apiKey}
          model={model}
          comfortableBlockTitles={comfortableBlockTitles}
          isLast={isLast}
          onNext={() => setIndex((i) => i + 1)}
          onMarkComfortable={onMarkComfortable}
          nextBlockTitle={nextBlockTitle}
          onOpenNext={onOpenNext}
        />
      </div>
    </div>
  )
}
