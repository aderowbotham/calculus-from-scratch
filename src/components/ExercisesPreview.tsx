import { useState } from 'react'
import type { Exercise } from '../types'
import { MathText } from './MathText'

function ExerciseRow({ exercise }: { exercise: Exercise }) {
  const [revealed, setRevealed] = useState(false)
  return (
    <li className="rounded-lg border border-border p-4">
      <p>
        <MathText text={exercise.prompt} />
      </p>
      {revealed ? (
        <p className="mt-2 text-sm text-ink-soft">
          Answer: <MathText text={`$${exercise.answer}$`} />
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-2 text-sm text-primary underline"
        >
          Show answer
        </button>
      )}
    </li>
  )
}

/**
 * A placeholder for the full exercise field (MathLive input and automatic
 * checking) built in later stages. For now, just shows the prompt and lets
 * the learner reveal the answer.
 */
export function ExercisesPreview({ exercises }: { exercises: Exercise[] }) {
  if (exercises.length === 0) return null
  return (
    <div className="mt-8">
      <h3 className="font-serif text-xl font-semibold text-ink">Exercises</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {exercises.map((exercise) => (
          <ExerciseRow key={exercise.id} exercise={exercise} />
        ))}
      </ul>
    </div>
  )
}
