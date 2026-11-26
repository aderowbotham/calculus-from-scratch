/**
 * The full Milestone 1 block map from SPEC.md, in order. Blocks not yet
 * written as lesson content (see ./blocks) still need a proper display
 * title wherever they are referenced, e.g. as a prerequisite or in a
 * step's "uses" list.
 */
export interface PlannedBlock {
  id: string
  title: string
}

export const BLOCK_MAP: PlannedBlock[] = [
  { id: 'variables-and-expressions', title: 'Variables and expressions' },
  { id: 'order-of-operations', title: 'Order of operations' },
  { id: 'negative-numbers', title: 'Negative numbers' },
  { id: 'fractions', title: 'Fractions' },
  { id: 'powers-and-indices', title: 'Powers and indices' },
  { id: 'expanding-brackets', title: 'Expanding brackets' },
  { id: 'rearranging-equations', title: 'Rearranging equations' },
  { id: 'simplifying-and-cancelling', title: 'Simplifying and cancelling' },
  { id: 'functions-and-fx-notation', title: 'Functions and f(x) notation' },
  { id: 'coordinates-and-graphs', title: 'Coordinates and graphs of functions' },
  { id: 'gradient-rise-over-run', title: 'Straight lines: gradient as rise over run' },
  { id: 'gradient-as-rate-of-change', title: 'Gradient as rate of change' },
  { id: 'delta-notation', title: 'Delta notation for change in' },
  { id: 'average-rate-of-change', title: 'Average rate of change' },
  { id: 'limits-intuitive', title: 'Limits: getting as close as we like' },
  { id: 'limit-notation', title: 'Limit notation' },
  { id: 'gradient-of-a-curve-at-a-point', title: 'Gradient of a curve at a point' },
  { id: 'derivative-from-first-principles', title: 'The derivative from first principles' },
  { id: 'derivative-of-x-squared', title: 'Derivative of x squared from first principles' },
  { id: 'derivative-notation', title: "Derivative notation: f'(x) and dy/dx" },
]

export const plannedTitleById: Record<string, string> = Object.fromEntries(
  BLOCK_MAP.map((b) => [b.id, b.title]),
)
