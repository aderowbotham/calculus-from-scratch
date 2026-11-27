/**
 * One question per block, in block-map order, for blocks 1-9 (the GCSE-level
 * algebra foundation). Blocks 10-20 are new calculus content this course
 * teaches from scratch, so the diagnostic does not probe prior knowledge of
 * them - they start as "not started" and are learned through the lessons.
 */
export interface DiagnosticQuestion {
  blockId: string
  prompt: string
  answer: string
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  { blockId: 'variables-and-expressions', prompt: 'If $x = 5$, what is $3x + 1$?', answer: '16' },
  { blockId: 'order-of-operations', prompt: 'Work out $4 + 2 \\times 3$.', answer: '10' },
  { blockId: 'negative-numbers', prompt: 'Work out $(-3) \\times 4$.', answer: '-12' },
  { blockId: 'fractions', prompt: 'Work out $\\frac{1}{3} + \\frac{1}{6}$.', answer: '1/2' },
  { blockId: 'powers-and-indices', prompt: 'Work out $2^4$.', answer: '16' },
  { blockId: 'expanding-brackets', prompt: 'Expand $2(x + 3)$.', answer: '2x + 6' },
  { blockId: 'rearranging-equations', prompt: 'Solve $2x + 1 = 9$ for $x$.', answer: '4' },
  { blockId: 'simplifying-and-cancelling', prompt: 'Simplify $5x + 2x - 3$.', answer: '7x - 3' },
  { blockId: 'functions-and-fx-notation', prompt: 'If $f(x) = 2x + 1$, what is $f(3)$?', answer: '7' },
]

/** Start at "Expanding brackets": a solid mid-to-upper GCSE checkpoint. */
export const DIAGNOSTIC_START_INDEX = 5
