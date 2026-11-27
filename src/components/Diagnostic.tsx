import { useRef, useState } from 'react'
import { DIAGNOSTIC_QUESTIONS, DIAGNOSTIC_START_INDEX } from '../content/diagnostic'
import { checkAnswer } from '../lib/answerCheck'
import { resolveBlockTitle } from '../lib/text'
import type { LearnerState } from '../types'
import { MathField, type MathFieldHandle } from './MathField'
import { MathText } from './MathText'

type Direction = 'up' | 'down' | null

interface Pending {
  nextIndex: number
  nextDirection: Direction
  done: boolean
}

type Phase =
  | { type: 'intro' }
  | { type: 'question'; index: number; direction: Direction }
  | { type: 'feedback'; correct: boolean; pending: Pending }
  | { type: 'summary' }

function resolveOutcome(index: number, direction: Direction, correct: boolean): Pending {
  if (correct) {
    if (direction === 'down') return { nextIndex: index, nextDirection: direction, done: true }
    const atTop = index === DIAGNOSTIC_QUESTIONS.length - 1
    return { nextIndex: atTop ? index : index + 1, nextDirection: 'up', done: atTop }
  }
  if (direction === 'up') return { nextIndex: index, nextDirection: direction, done: true }
  const atBottom = index === 0
  return { nextIndex: atBottom ? index : index - 1, nextDirection: 'down', done: atBottom }
}

export function Diagnostic({
  onFinish,
  onSkip,
}: {
  onFinish: (comfortableBlockIds: string[]) => void
  onSkip: () => void
}) {
  const [phase, setPhase] = useState<Phase>({ type: 'intro' })
  const [highestTicked, setHighestTicked] = useState(-1)
  const [answerLatex, setAnswerLatex] = useState('')
  const [editableStates, setEditableStates] = useState<Record<string, LearnerState> | null>(null)
  const fieldRef = useRef<MathFieldHandle>(null)

  function goToSummary(finalHighest: number) {
    const states: Record<string, LearnerState> = {}
    DIAGNOSTIC_QUESTIONS.forEach((q, i) => {
      states[q.blockId] = i <= finalHighest ? 'comfortable' : 'not-started'
    })
    setEditableStates(states)
    setPhase({ type: 'summary' })
  }

  function handleAnswer(correct: boolean) {
    if (phase.type !== 'question') return
    const pending = resolveOutcome(phase.index, phase.direction, correct)
    const finalHighest = correct ? Math.max(highestTicked, phase.index) : highestTicked
    setHighestTicked(finalHighest)
    setPhase({ type: 'feedback', correct, pending })
  }

  function handleCheck() {
    if (phase.type !== 'question') return
    const q = DIAGNOSTIC_QUESTIONS[phase.index]
    handleAnswer(checkAnswer(answerLatex, q.answer))
  }

  function handleContinue() {
    if (phase.type !== 'feedback') return
    const { pending } = phase
    if (pending.done) {
      goToSummary(highestTicked)
      return
    }
    setAnswerLatex('')
    fieldRef.current?.setValue('')
    setPhase({ type: 'question', index: pending.nextIndex, direction: pending.nextDirection })
  }

  function toggleBlock(blockId: string) {
    setEditableStates((prev) => {
      if (!prev) return prev
      const next: LearnerState = prev[blockId] === 'comfortable' ? 'not-started' : 'comfortable'
      return { ...prev, [blockId]: next }
    })
  }

  if (phase.type === 'intro') {
    return (
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink">Quick check</h2>
        <p className="mt-2 text-ink-soft">
          A few questions to see what you are already comfortable with, so we can start in the
          right place. "I don't know" is a completely normal answer. You can edit everything at
          the end.
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setPhase({ type: 'question', index: DIAGNOSTIC_START_INDEX, direction: null })}
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
          >
            Start
          </button>
          <button type="button" onClick={onSkip} className="text-sm text-primary underline">
            Skip for now
          </button>
        </div>
      </div>
    )
  }

  if (phase.type === 'question') {
    const q = DIAGNOSTIC_QUESTIONS[phase.index]
    return (
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink">Quick check</h2>
        <div className="mt-4 rounded-lg border border-border bg-white p-5">
          <MathText text={q.prompt} />
          <div className="mt-3">
            <MathField ref={fieldRef} onChange={setAnswerLatex} />
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={handleCheck}
              className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
            >
              Check
            </button>
            <button
              type="button"
              onClick={() => handleAnswer(false)}
              className="rounded-md border border-ink px-4 py-2 font-medium text-ink"
            >
              I don't know
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (phase.type === 'feedback') {
    return (
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink">Quick check</h2>
        <div className="mt-4 rounded-lg border border-border bg-white p-5">
          <p className="text-ink">{phase.correct ? 'Correct.' : "That's okay – this tells us where to start."}</p>
          <button
            type="button"
            onClick={handleContinue}
            className="mt-4 rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
          >
            {phase.pending.done ? 'See my results' : 'Continue'}
          </button>
        </div>
      </div>
    )
  }

  // Summary
  return (
    <div>
      <h2 className="font-serif text-2xl font-semibold text-ink">Here's what we found</h2>
      <p className="mt-2 text-ink-soft">
        Tick anything you are comfortable with, and untick anything you are not. You can change
        this at any time later too.
      </p>
      <ul className="mt-4 flex flex-col gap-2">
        {DIAGNOSTIC_QUESTIONS.map((q) => {
          const comfortable = editableStates?.[q.blockId] === 'comfortable'
          return (
            <li key={q.blockId} className="rounded-lg border border-border bg-white px-4 py-3">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={comfortable}
                  onChange={() => toggleBlock(q.blockId)}
                  className="h-4 w-4"
                />
                <span aria-hidden="true">{comfortable ? '✓' : '○'}</span>
                <span className="text-ink">{resolveBlockTitle(q.blockId)}</span>
                <span className="text-sm text-ink-soft">{comfortable ? 'Comfortable' : 'Not started'}</span>
              </label>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        onClick={() => onFinish(Object.entries(editableStates ?? {}).filter(([, s]) => s === 'comfortable').map(([id]) => id))}
        className="mt-4 rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
      >
        Done
      </button>
    </div>
  )
}
