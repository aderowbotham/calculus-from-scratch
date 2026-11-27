export type LearnerState = 'not-started' | 'learning' | 'comfortable'

export interface StepVideo {
  /** Full YouTube watch URL, verified to exist and cover this step before being added. */
  url: string
  title: string
  startSeconds?: number
  endSeconds?: number
}

export interface Step {
  id: string
  title: string
  /** Block ids this step relies on. */
  uses: string[]
  /** Body text. Inline maths is wrapped in $...$, block maths in $$...$$. */
  body: string
  video?: StepVideo
}

export interface Exercise {
  id: string
  prompt: string
  /** The expected answer, as a maths expression checked for equivalence via the Compute Engine. */
  answer: string
  /** Worked solution steps, shown one at a time when the learner asks to see them. */
  workedSolution: string[]
}

export interface Block {
  id: string
  title: string
  prerequisites: string[]
  steps: Step[]
  exercises: Exercise[]
}
