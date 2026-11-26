export type LearnerState = 'not-started' | 'learning' | 'comfortable'

export interface Step {
  id: string
  title: string
  /** Block ids this step relies on. */
  uses: string[]
  /** Body text. Inline maths is wrapped in $...$, block maths in $$...$$. */
  body: string
}

export interface Exercise {
  id: string
  prompt: string
  /** The expected answer, as a maths expression (for the Compute Engine check added later). */
  answer: string
}

export interface Block {
  id: string
  title: string
  prerequisites: string[]
  steps: Step[]
  exercises: Exercise[]
}
