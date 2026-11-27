import type { Block } from '../../types'

export const maxOrMin: Block = {
  id: 'max-or-min',
  title: 'Maximum or minimum?',
  prerequisites: ['stationary-points', 'second-derivative'],
  steps: [
    {
      id: 'mom-0',
      title: 'Revisiting a stationary point',
      uses: ['stationary-points'],
      body: 'Earlier, you found that $y = x^2 - 6x$ has a stationary point at $x = 3$. Checking values either side: at $x=2$, $y=-8$; at $x=3$, $y=-9$; at $x=4$, $y=-8$. The curve dips down to $x=3$ then rises again, so this stationary point is a minimum.',
    },
    {
      id: 'mom-1',
      title: 'A quicker way: the second derivative',
      uses: [],
      body: 'Checking values either side works, but the second derivative gives a quicker test. For $y = x^2 - 6x$: $\\frac{dy}{dx} = 2x-6$, so $\\frac{d^2y}{dx^2} = 2$.',
    },
    {
      id: 'mom-2',
      title: 'Positive means a minimum',
      uses: [],
      body: 'Since $\\frac{d^2y}{dx^2}=2$ is positive here, confirming what you saw above: the curve bends upwards at the stationary point. In general, if $\\frac{d^2y}{dx^2} > 0$ at a stationary point, it is a minimum.',
    },
    {
      id: 'mom-3',
      title: 'Negative means a maximum',
      uses: [],
      body: 'If instead $\\frac{d^2y}{dx^2} < 0$ at a stationary point, the curve bends downwards there, so it is a maximum.',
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
