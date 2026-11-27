/**
 * A pool of 3 candidate questions per block, in block-map order, for blocks
 * 1-9 (the GCSE-level algebra foundation). Each quick check randomly draws 2
 * of the 3 per topic. A block is ticked only if both drawn questions for
 * that block are answered correctly. Blocks 10-20 are new calculus content
 * this course teaches from scratch, so the diagnostic does not probe prior
 * knowledge of them - they start as "not started" and are learned through
 * the lessons.
 */
export interface DiagnosticQuestion {
  prompt: string
  answer: string
}

export interface DiagnosticTopic {
  blockId: string
  questions: [DiagnosticQuestion, DiagnosticQuestion, DiagnosticQuestion]
}

export const DIAGNOSTIC_TOPICS: DiagnosticTopic[] = [
  {
    blockId: 'variables-and-expressions',
    questions: [
      { prompt: 'If $x = 5$, what is $3x + 1$?', answer: '16' },
      { prompt: 'If $x = 2$, what is $5x - 3$?', answer: '7' },
      { prompt: 'If $x = 4$, what is $2x + 5$?', answer: '13' },
    ],
  },
  {
    blockId: 'order-of-operations',
    questions: [
      { prompt: 'Work out $4 + 2 \\times 3$.', answer: '10' },
      { prompt: 'Work out $3 \\times 5 - 2$.', answer: '13' },
      { prompt: 'Work out $(6 - 2) \\times 3$.', answer: '12' },
    ],
  },
  {
    blockId: 'negative-numbers',
    questions: [
      { prompt: 'Work out $(-3) \\times 4$.', answer: '-12' },
      { prompt: 'Work out $-5 + 8$.', answer: '3' },
      { prompt: 'Work out $(-2) \\times (-6)$.', answer: '12' },
    ],
  },
  {
    blockId: 'fractions',
    questions: [
      { prompt: 'Work out $\\frac{1}{3} + \\frac{1}{6}$.', answer: '1/2' },
      { prompt: 'Work out $\\frac{2}{5} + \\frac{1}{5}$.', answer: '3/5' },
      { prompt: 'Work out $\\frac{3}{4} - \\frac{1}{4}$.', answer: '1/2' },
    ],
  },
  {
    blockId: 'powers-and-indices',
    questions: [
      { prompt: 'Work out $2^4$.', answer: '16' },
      { prompt: 'Work out $3^3$.', answer: '27' },
      { prompt: 'Work out $5^2$.', answer: '25' },
    ],
  },
  {
    blockId: 'expanding-brackets',
    questions: [
      { prompt: 'Expand $2(x + 3)$.', answer: '2x + 6' },
      { prompt: 'Expand $3(x + 4)$.', answer: '3x + 12' },
      { prompt: 'Expand $4(2x - 1)$.', answer: '8x - 4' },
    ],
  },
  {
    blockId: 'rearranging-equations',
    questions: [
      { prompt: 'Solve $2x + 1 = 9$ for $x$.', answer: '4' },
      { prompt: 'Solve $x - 5 = 12$ for $x$.', answer: '17' },
      { prompt: 'Solve $3x = 21$ for $x$.', answer: '7' },
    ],
  },
  {
    blockId: 'simplifying-and-cancelling',
    questions: [
      { prompt: 'Simplify $5x + 2x - 3$.', answer: '7x - 3' },
      { prompt: 'Simplify $4x + 3x - 2$.', answer: '7x - 2' },
      { prompt: 'Simplify $6x - 2x + 5$.', answer: '4x + 5' },
    ],
  },
  {
    blockId: 'functions-and-fx-notation',
    questions: [
      { prompt: 'If $f(x) = 2x + 1$, what is $f(3)$?', answer: '7' },
      { prompt: 'If $f(x) = 3x - 1$, what is $f(2)$?', answer: '5' },
      { prompt: 'If $f(x) = x + 4$, what is $f(5)$?', answer: '9' },
    ],
  },
]
