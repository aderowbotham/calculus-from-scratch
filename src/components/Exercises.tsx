import { useRef, useState } from 'react'
import { askWhereWrong } from '../ai/tutor'
import { checkAnswer } from '../lib/answerCheck'
import type { Exercise } from '../types'
import { MathField, type MathFieldHandle } from './MathField'
import { MathText } from './MathText'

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
    return <p className="mt-2 text-sm text-ink-soft">Asking the tutor...</p>
  }
  if (state.status === 'error') {
    return (
      <p className="mt-2 text-sm text-ink-soft">
        {state.error === 'no-key'
          ? 'The AI tutor is not connected yet. Add an API key in Settings to use this.'
          : state.error}
      </p>
    )
  }
  return (
    <div className="mt-2 border-t border-border pt-2">
      <MathText text={state.text} />
    </div>
  )
}

function WorkedSolution({ steps }: { steps: string[] }) {
  const [index, setIndex] = useState(0)
  return (
    <div className="mt-3 border-t border-border pt-3">
      {steps.slice(0, index + 1).map((text, i) => (
        <div key={i} className="mt-2">
          <MathText text={text} />
        </div>
      ))}
      {index < steps.length - 1 && (
        <button
          type="button"
          onClick={() => setIndex((i) => i + 1)}
          className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-ink"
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
}: {
  exercise: Exercise
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
}) {
  const [answerLatex, setAnswerLatex] = useState('')
  const [status, setStatus] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered')
  const [showWorkedSolution, setShowWorkedSolution] = useState(false)
  const [whereWrong, setWhereWrong] = useState<WhyState>({ status: 'idle' })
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

  return (
    <li className="rounded-lg border border-border p-4">
      <MathText text={exercise.prompt} />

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
            className="rounded-md border border-border px-2 py-1 text-sm text-ink"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {status === 'unanswered' && (
        <button
          type="button"
          onClick={handleCheck}
          className="mt-3 rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
        >
          Check
        </button>
      )}

      {status === 'correct' && <p className="mt-3 text-sm text-ink">Correct.</p>}

      {status === 'incorrect' && (
        <div className="mt-3">
          <p className="text-sm text-ink">That is not right yet.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleTryAgain}
              className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-ink"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={handleWhereWrong}
              className="rounded-md border border-ink px-3 py-1.5 text-sm font-medium text-ink"
            >
              Show me where I went wrong
            </button>
            <button
              type="button"
              onClick={() => setShowWorkedSolution(true)}
              className="rounded-md border border-ink px-3 py-1.5 text-sm font-medium text-ink"
            >
              Show worked solution
            </button>
          </div>

          <AiNote state={whereWrong} />

          {showWorkedSolution && <WorkedSolution steps={exercise.workedSolution} />}
        </div>
      )}
    </li>
  )
}

export function Exercises({
  exercises,
  apiKey,
  model,
  comfortableBlockTitles,
}: {
  exercises: Exercise[]
  apiKey: string
  model: string
  comfortableBlockTitles: string[]
}) {
  if (exercises.length === 0) return null
  return (
    <div className="mt-8">
      <h3 className="font-serif text-xl font-semibold text-ink">Exercises</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            apiKey={apiKey}
            model={model}
            comfortableBlockTitles={comfortableBlockTitles}
          />
        ))}
      </ul>
    </div>
  )
}
