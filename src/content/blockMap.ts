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
  { id: 'equation-of-a-straight-line', title: 'Equation of a straight line: y = mx + c' },
  { id: 'the-power-rule', title: 'The power rule' },
  { id: 'constant-multiples-and-sums', title: 'Constant multiples and sums' },
  { id: 'negative-and-fractional-powers', title: 'Negative and fractional powers' },
  { id: 'tangent-line-equation', title: 'Gradient at a point and the equation of a tangent line' },
  { id: 'stationary-points', title: 'Stationary points' },
  { id: 'second-derivative', title: 'The second derivative' },
  { id: 'max-or-min', title: 'Maximum or minimum?' },
  { id: 'optimisation', title: 'Optimisation' },
  { id: 'rates-of-change-real-world', title: 'Rates of change in the real world' },
  { id: 'composite-functions', title: 'Composite functions' },
  { id: 'chain-rule', title: 'The chain rule' },
  { id: 'product-rule', title: 'The product rule' },
  { id: 'quotient-rule', title: 'The quotient rule' },
  { id: 'derivative-of-e-x', title: 'The number e and the derivative of eˣ' },
  { id: 'natural-log', title: 'Natural logarithm ln x and its derivative' },
  { id: 'radians', title: 'Radians' },
  { id: 'derivatives-of-sin-cos', title: 'Derivatives of sin x and cos x' },
  { id: 'sigma-notation', title: 'Sigma notation' },
  { id: 'area-under-curve-rectangles', title: 'Area under a curve: approximating with rectangles' },
  { id: 'from-rectangles-to-integral', title: 'From rectangles to the integral' },
  { id: 'antiderivatives', title: 'Antiderivatives' },
  { id: 'indefinite-integrals', title: 'Indefinite integrals and the + C' },
  { id: 'integrating-powers', title: 'Integrating powers' },
  { id: 'fundamental-theorem-of-calculus', title: 'The Fundamental Theorem of Calculus' },
  { id: 'evaluating-definite-integrals', title: 'Evaluating definite integrals' },
  { id: 'area-below-axis', title: 'Area below the axis' },
  { id: 'area-between-curves', title: 'Area between two curves' },
  { id: 'integrating-e-sin-cos', title: 'Integrating eˣ, sin x and cos x' },
  { id: 'integration-by-substitution', title: 'Integration by substitution' },
  { id: 'integration-by-parts', title: 'Integration by parts' },
  { id: 'integration-applications', title: 'Applications: distance from speed, and other accumulations' },
]

export const plannedTitleById: Record<string, string> = Object.fromEntries(
  BLOCK_MAP.map((b) => [b.id, b.title]),
)
