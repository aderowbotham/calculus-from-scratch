import type { Block } from '../../types'

export const constantMultiplesAndSums: Block = {
  id: 'constant-multiples-and-sums',
  title: 'Constant multiples and sums',
  prerequisites: ['the-power-rule'],
  steps: [
    {
      id: 'cms-1',
      title: 'Constant multiples',
      uses: [],
      body: 'If a function is multiplied by a constant number, the derivative is multiplied by that same constant:\n\n$$\\frac{d}{dx}\\big(k f(x)\\big) = k f\'(x)$$\n\nFor example, since $\\frac{d}{dx}(x^2) = 2x$:\n\n$$\\frac{d}{dx}(3x^2) = 3 \\times 2x = 6x$$',
    },
    {
      id: 'cms-2',
      title: 'The sum rule',
      uses: [],
      body: 'The derivative of a sum is the sum of the derivatives:\n\n$$\\frac{d}{dx}\\big(f(x) + g(x)\\big) = f\'(x) + g\'(x)$$',
    },
    {
      id: 'cms-3',
      title: 'The derivative of a constant',
      uses: [],
      body: 'A constant number on its own, like $7$, does not change as $x$ changes, so its derivative is $0$:\n\n$$\\frac{d}{dx}(7) = 0$$',
    },
    {
      id: 'cms-4',
      title: 'Differentiating term by term',
      uses: [],
      body: 'Combining these rules, you can differentiate a whole expression one term at a time. For $y = 3x^2 + 5x + 7$:\n\n$$\\frac{dy}{dx} = 6x + 5 + 0 = 6x + 5$$',
    },
    {
      id: 'cms-5',
      title: 'A worked example',
      uses: [],
      body: 'For $y = 2x^3 - 4x^2 + 1$:\n\n$$\\frac{dy}{dx} = 6x^2 - 8x$$',
    },
  ],
  exercises: [
    {
      id: 'cms-ex1',
      prompt: 'Differentiate $y = 4x^3 + 2x$.',
      answer: '12x^2 + 2',
      workedSolution: ['Differentiate term by term:', '$$\\frac{dy}{dx} = 12x^2 + 2$$'],
    },
    {
      id: 'cms-ex2',
      prompt: 'Differentiate $y = 5x^2 - 3x + 8$.',
      answer: '10x - 3',
      workedSolution: ['Differentiate term by term. The constant $8$ disappears:', '$$\\frac{dy}{dx} = 10x - 3$$'],
    },
    {
      id: 'cms-ex3',
      prompt: 'Differentiate $y = 7$.',
      answer: '0',
      workedSolution: ['A constant has gradient $0$:', '$$\\frac{dy}{dx} = 0$$'],
    },
  ],
}
