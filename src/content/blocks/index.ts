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
import { equationOfAStraightLine } from './equation-of-a-straight-line'
import { thePowerRule } from './the-power-rule'
import { constantMultiplesAndSums } from './constant-multiples-and-sums'
import { negativeAndFractionalPowers } from './negative-and-fractional-powers'
import { tangentLineEquation } from './tangent-line-equation'
import { stationaryPoints } from './stationary-points'
import { secondDerivative } from './second-derivative'
import { maxOrMin } from './max-or-min'
import { optimisation } from './optimisation'
import { ratesOfChangeRealWorld } from './rates-of-change-real-world'
import { compositeFunctions } from './composite-functions'
import { chainRule } from './chain-rule'
import { productRule } from './product-rule'
import { quotientRule } from './quotient-rule'
import { derivativeOfEX } from './derivative-of-e-x'
import { naturalLog } from './natural-log'
import { radians } from './radians'
import { derivativesOfSinCos } from './derivatives-of-sin-cos'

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
  equationOfAStraightLine,
  thePowerRule,
  constantMultiplesAndSums,
  negativeAndFractionalPowers,
  tangentLineEquation,
  stationaryPoints,
  secondDerivative,
  maxOrMin,
  optimisation,
  ratesOfChangeRealWorld,
  compositeFunctions,
  chainRule,
  productRule,
  quotientRule,
  derivativeOfEX,
  naturalLog,
  radians,
  derivativesOfSinCos,
]

export const blocksById: Record<string, Block> = Object.fromEntries(
  blocks.map((block) => [block.id, block]),
)
