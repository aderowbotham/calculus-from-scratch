import { N, parse } from '@cortex-js/compute-engine'

const TRIAL_COUNT = 5
const RELATIVE_TOLERANCE = 1e-6

function randomTestValue(): number {
  return Math.round((Math.random() * 8 + 1) * 100) / 100
}

/**
 * Checks whether two maths expressions are equivalent by evaluating both
 * at several random values for their free variables, per SPEC.md.
 */
export function checkAnswer(learnerLatex: string, expectedLatex: string): boolean {
  if (!learnerLatex.trim()) return false

  let learnerExpr: ReturnType<typeof parse>
  let expectedExpr: ReturnType<typeof parse>
  try {
    learnerExpr = parse(learnerLatex)
    expectedExpr = parse(expectedLatex)
  } catch {
    return false
  }

  const variables = Array.from(
    new Set([...learnerExpr.freeVariables, ...expectedExpr.freeVariables]),
  )

  for (let trial = 0; trial < TRIAL_COUNT; trial++) {
    const values: Record<string, number> = {}
    for (const v of variables) values[v] = randomTestValue()

    let learnerValue: unknown
    let expectedValue: unknown
    try {
      learnerValue = N(learnerExpr.subs(values)).valueOf()
      expectedValue = N(expectedExpr.subs(values)).valueOf()
    } catch {
      return false
    }

    if (typeof learnerValue !== 'number' || typeof expectedValue !== 'number') return false
    if (!Number.isFinite(learnerValue) || !Number.isFinite(expectedValue)) return false
    if (Math.abs(learnerValue - expectedValue) > RELATIVE_TOLERANCE * Math.max(1, Math.abs(expectedValue))) {
      return false
    }
  }

  return true
}
