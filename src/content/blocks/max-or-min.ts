import type { Block } from '../../types'

export const maxOrMin: Block = {
  id: 'max-or-min',
  title: 'Maximum or minimum?',
  prerequisites: ['second-derivative'],
  steps: [
    {
      id: 'mom-1',
      title: 'Using the second derivative to classify',
      uses: [],
      body: 'At a stationary point, the second derivative tells you whether it is a maximum or a minimum.',
    },
    {
      id: 'mom-2',
      title: 'Positive means a minimum',
      uses: [],
      body: 'If $\\frac{d^2y}{dx^2} > 0$ at the stationary point, the curve bends upwards there, so it is a minimum.',
    },
    {
      id: 'mom-3',
      title: 'Negative means a maximum',
      uses: [],
      body: 'If $\\frac{d^2y}{dx^2} < 0$ at the stationary point, the curve bends downwards there, so it is a maximum.',
    },
    {
      id: 'mom-4',
      title: 'A worked example',
      uses: ['stationary-points'],
      body: 'For $y = x^2 - 6x$, the stationary point is at $x = 3$. The second derivative is $\\frac{d^2y}{dx^2} = 2$, which is positive, so this stationary point is a minimum.',
    },
    {
      id: 'mom-5',
      title: 'When the second derivative is zero',
      uses: [],
      body: 'If $\\frac{d^2y}{dx^2} = 0$ at the stationary point, this test does not decide the type. The point could be a maximum, a minimum, or a point of inflection, and needs checking another way.',
    },
  ],
  exercises: [
    {
      id: 'mom-ex1',
      prompt:
        'For $y = x^2 - 6x$, is the stationary point at $x = 3$ a maximum or a minimum? Answer with the value of $\\frac{d^2y}{dx^2}$.',
      answer: '2',
      workedSolution: [
        '$$\\frac{dy}{dx} = 2x - 6 \\qquad \\frac{d^2y}{dx^2} = 2$$',
        'This is positive, so the stationary point is a minimum.',
      ],
    },
    {
      id: 'mom-ex2',
      prompt: 'For $y = -x^2 + 4x$, what is $\\frac{d^2y}{dx^2}$?',
      answer: '-2',
      workedSolution: [
        '$$\\frac{dy}{dx} = -2x + 4$$',
        '$$\\frac{d^2y}{dx^2} = -2$$',
        'This is negative, so any stationary point is a maximum.',
      ],
    },
    {
      id: 'mom-ex3',
      prompt: 'For $y = x^3$, what is $\\frac{d^2y}{dx^2}$ at $x = 0$ (the stationary point)?',
      answer: '0',
      workedSolution: ['$$\\frac{dy}{dx} = 3x^2 \\qquad \\frac{d^2y}{dx^2} = 6x$$', 'At $x = 0$:', '$$\\frac{d^2y}{dx^2} = 0$$'],
    },
  ],
}
