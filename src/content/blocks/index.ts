import type { Block } from '../../types'
import { variablesAndExpressions } from './variables-and-expressions'
import { orderOfOperations } from './order-of-operations'
import { negativeNumbers } from './negative-numbers'
import { fractions } from './fractions'
import { powersAndIndices } from './powers-and-indices'
import { expandingBrackets } from './expanding-brackets'
import { rearrangingEquations } from './rearranging-equations'
import { simplifyingAndCancelling } from './simplifying-and-cancelling'
import { functionsAndFxNotation } from './functions-and-fx-notation'
import { coordinatesAndGraphs } from './coordinates-and-graphs'
import { gradientRiseOverRun } from './gradient-rise-over-run'
import { gradientAsRateOfChange } from './gradient-as-rate-of-change'
import { deltaNotation } from './delta-notation'
import { averageRateOfChange } from './average-rate-of-change'
import { limitsIntuitive } from './limits-intuitive'
import { limitNotation } from './limit-notation'
import { gradientOfACurveAtAPoint } from './gradient-of-a-curve-at-a-point'
import { derivativeFromFirstPrinciples } from './derivative-from-first-principles'
import { derivativeOfXSquared } from './derivative-of-x-squared'
import { derivativeNotation } from './derivative-notation'

export const blocks: Block[] = [
  variablesAndExpressions,
  orderOfOperations,
  negativeNumbers,
  fractions,
  powersAndIndices,
  expandingBrackets,
  rearrangingEquations,
  simplifyingAndCancelling,
  functionsAndFxNotation,
  coordinatesAndGraphs,
  gradientRiseOverRun,
  gradientAsRateOfChange,
  deltaNotation,
  averageRateOfChange,
  limitsIntuitive,
  limitNotation,
  gradientOfACurveAtAPoint,
  derivativeFromFirstPrinciples,
  derivativeOfXSquared,
  derivativeNotation,
]

export const blocksById: Record<string, Block> = Object.fromEntries(
  blocks.map((block) => [block.id, block]),
)
