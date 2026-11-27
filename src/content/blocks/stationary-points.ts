import type { Block } from '../../types'

export const stationaryPoints: Block = {
  id: 'stationary-points',
  title: 'Stationary points',
  prerequisites: ['constant-multiples-and-sums', 'rearranging-equations'],
  steps: [
    {
      id: 'sp-1',
      title: 'What a stationary point is',
      uses: [],
      body: 'A stationary point is a point on a curve where the gradient is zero: the tangent line is horizontal.',
    },
    {
      id: 'sp-2',
      title: 'Finding stationary points',
      uses: [],
      body: 'To find stationary points, differentiate, set the derivative equal to zero, and solve for $x$.',
    },
    {
      id: 'sp-3',
      title: 'A worked example',
      uses: [],
      body: 'For $y = x^2 - 4x + 1$:\n\n$$\\frac{dy}{dx} = 2x - 4$$\n\nSet this equal to zero:\n\n$$2x - 4 = 0$$\n\nso $x = 2$.',
    },
    {
      id: 'sp-4',
      title: 'Finding the y-coordinate',
      uses: [],
      body: 'Substitute $x = 2$ back into the original equation:\n\n$$y = 2^2 - 4 \\times 2 + 1 = -3$$\n\nSo the stationary point is $(2, -3)$.',
    },
    {
      id: 'sp-5',
      title: 'Types of stationary point',
      uses: [],
      body: 'A stationary point can be a minimum (the curve dips down then rises), a maximum (the curve rises then dips down), or a point of inflection (the curve flattens briefly but keeps going the same way).',
    },
  ],
  exercises: [
    {
      id: 'sp-ex1',
      prompt: 'For $y = x^2 - 6x$, find the x-coordinate of the stationary point.',
      answer: '3',
      workedSolution: ['$$\\frac{dy}{dx} = 2x - 6$$', 'Set to zero:', '$$2x - 6 = 0 \\Rightarrow x = 3$$'],
    },
    {
      id: 'sp-ex2',
      prompt: 'For $y = x^2 + 2x + 5$, find the x-coordinate of the stationary point.',
      answer: '-1',
      workedSolution: ['$$\\frac{dy}{dx} = 2x + 2$$', '$$2x + 2 = 0 \\Rightarrow x = -1$$'],
    },
    {
      id: 'sp-ex3',
      prompt: 'For $y = x^2 - 6x$ with stationary point at $x = 3$, what is the y-coordinate?',
      answer: '-9',
      workedSolution: ['Substitute $x = 3$:', '$$y = 3^2 - 6 \\times 3 = 9 - 18 = -9$$'],
    },
  ],
}
