import type { Block } from '../../types'

export const secondDerivative: Block = {
  id: 'second-derivative',
  title: 'The second derivative',
  prerequisites: ['constant-multiples-and-sums'],
  steps: [
    {
      id: 'sd-1',
      title: 'Differentiating again',
      uses: [],
      body: 'You can differentiate a derivative itself. Doing this gives the second derivative: the rate of change of the rate of change.',
    },
    {
      id: 'sd-2',
      title: 'Notation',
      uses: [],
      body: 'The second derivative is written $\\frac{d^2y}{dx^2}$ or $f\'\'(x)$ (read "f double prime of x").',
    },
    {
      id: 'sd-3',
      title: 'A worked example',
      uses: [],
      body: 'For $y = x^3$:\n\n$$\\frac{dy}{dx} = 3x^2 \\qquad \\frac{d^2y}{dx^2} = 6x$$',
    },
    {
      id: 'sd-4',
      title: 'What it measures',
      uses: [],
      body: 'If $y$ is distance travelled over time, $\\frac{dy}{dx}$ is speed, and $\\frac{d^2y}{dx^2}$ is acceleration: how quickly the speed itself is changing.',
    },
  ],
  exercises: [
    {
      id: 'sd-ex1',
      prompt: 'For $y = x^4$, what is $\\frac{d^2y}{dx^2}$?',
      answer: '12x^2',
      workedSolution: ['$$\\frac{dy}{dx} = 4x^3$$', 'Differentiate again:', '$$\\frac{d^2y}{dx^2} = 12x^2$$'],
    },
    {
      id: 'sd-ex2',
      prompt: 'For $y = x^2 + 3x$, what is $\\frac{d^2y}{dx^2}$?',
      answer: '2',
      workedSolution: ['$$\\frac{dy}{dx} = 2x + 3$$', 'Differentiate again:', '$$\\frac{d^2y}{dx^2} = 2$$'],
    },
    {
      id: 'sd-ex3',
      prompt: 'For $y = 5x^3 - 2x$, what is $\\frac{d^2y}{dx^2}$ when $x = 1$?',
      answer: '30',
      workedSolution: [
        '$$\\frac{dy}{dx} = 15x^2 - 2$$',
        '$$\\frac{d^2y}{dx^2} = 30x$$',
        'At $x = 1$:',
        '$$\\frac{d^2y}{dx^2} = 30$$',
      ],
    },
  ],
}
