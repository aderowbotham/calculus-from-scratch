import { useRef, useState } from 'react'
import { DIAGNOSTIC_TOPICS } from '../content/diagnostic'
import { checkAnswer } from '../lib/answerCheck'
import { resolveBlockTitle } from '../lib/text'
import type { LearnerState } from '../types'
import { MathField, type MathFieldHandle } from './MathField'
import { MathText } from './MathText'

interface DrawnQuestion {
  blockId: string
  prompt: string
  answer: string
}

type Phase =
  | { type: 'intro' }
  | { type: 'question'; index: number }
  | { type: 'feedback'; index: number; correct: boolean }
  | { type: 'summary' }

function drawQuestions(): DrawnQuestion[] {
  return DIAGNOSTIC_TOPICS.flatMap((topic) => {
    const skip = Math.floor(Math.random() * topic.questions.length)
    return topic.questions
      .filter((_, i) => i !== skip)
      .map((q) => ({ blockId: topic.blockId, prompt: q.prompt, answer: q.answer }))
  })
}

export function Diagnostic({
  onFinish,
  onSkip,
}: {
  onFinish: (comfortableBlockIds: string[]) => void
  onSkip: () => void
}) {
  const [phase, setPhase] = useState<Phase>({ type: 'intro' })
  const [questions] = useState<DrawnQuestion[]>(drawQuestions)
  const [correctByIndex, setCorrectByIndex] = useState<boolean[]>(() => questions.map(() => false))
  const [answerLatex, setAnswerLatex] = useState('')
  const [editableStates, setEditableStates] = useState<Record<string, LearnerState> | null>(null)
  const fieldRef = useRef<MathFieldHandle>(null)

  function goToSummary(finalCorrect: boolean[]) {
    const states: Record<string, LearnerState> = {}
    DIAGNOSTIC_TOPICS.forEach((topic) => {
      const topicResults = finalCorrect.filter((_, i) => questions[i].blockId === topic.blockId)
      const bothCorrect = topicResults.length > 0 && topicResults.every(Boolean)
      states[topic.blockId] = bothCorrect ? 'comfortable' : 'not-started'
    })
    setEditableStates(states)
    setPhase({ type: 'summary' })
  }

  function handleAnswer(correct: boolean) {
    if (phase.type !== 'question') return
    const next = [...correctByIndex]
    next[phase.index] = correct
    setCorrectByIndex(next)
    setPhase({ type: 'feedback', index: phase.index, correct })
  }

  function handleCheck() {
    if (phase.type !== 'question') return
    const q = questions[phase.index]
    handleAnswer(checkAnswer(answerLatex, q.answer))
  }

  function handleContinue() {
    if (phase.type !== 'feedback') return
    const nextIndex = phase.index + 1
    if (nextIndex >= questions.length) {
      goToSummary(correctByIndex)
      return
    }
    setAnswerLatex('')
    fieldRef.current?.setValue('')
    setPhase({ type: 'question', index: nextIndex })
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
          Two questions per foundation topic, so we can see what you are already comfortable with.
          "I don't know" is a completely normal answer. You can edit everything at the end.
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setPhase({ type: 'question', index: 0 })}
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
    const q = questions[phase.index]
    return (
      <div>
        <h2 className="font-serif text-2xl font-semibold text-ink">Quick check</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Question {phase.index + 1} of {questions.length}
        </p>
        <div className="mt-4 rounded-lg border border-border bg-white p-5">
          <MathText text={q.prompt} />
          <div className="mt-3">
            <MathField ref={fieldRef} onChange={setAnswerLatex} onEnter={handleCheck} />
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
    const isLast = phase.index + 1 >= questions.length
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
            {isLast ? 'See my results' : 'Continue'}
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
        {DIAGNOSTIC_TOPICS.map((topic) => {
          const comfortable = editableStates?.[topic.blockId] === 'comfortable'
          return (
            <li key={topic.blockId} className="rounded-lg border border-border bg-white px-4 py-3">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={comfortable}
                  onChange={() => toggleBlock(topic.blockId)}
                  className="h-4 w-4"
                />
                <span aria-hidden="true">{comfortable ? '✓' : '○'}</span>
                <span className="text-ink">{resolveBlockTitle(topic.blockId)}</span>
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
