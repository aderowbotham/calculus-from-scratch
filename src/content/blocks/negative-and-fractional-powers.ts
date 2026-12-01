import type { Block } from '../../types'

export const negativeAndFractionalPowers: Block = {
  id: 'negative-and-fractional-powers',
  title: 'Negative and fractional powers',
  prerequisites: ['the-power-rule', 'powers-and-indices'],
  steps: [
    {
      id: 'nfp-1',
      title: 'Rewriting $\\frac{1}{x}$ as a power',
      uses: [],
      body: 'Recall from indices that $\\frac{1}{x^n} = x^{-n}$. For example, $\\frac{1}{x} = x^{-1}$ and $\\frac{1}{x^2} = x^{-2}$.',
    },
    {
      id: 'nfp-2',
      title: 'Differentiating $\\frac{1}{x}$',
      uses: ['the-power-rule'],
      body: 'Rewrite $\\frac{1}{x}$ as $x^{-1}$, then apply the power rule:\n\n$$\\frac{d}{dx}(x^{-1}) = -1 \\cdot x^{-2} = -\\frac{1}{x^2}$$',
    },
    {
      id: 'nfp-3',
      title: 'Rewriting a square root as a power',
      uses: [],
      body: 'Recall that $\\sqrt{x} = x^{1/2}$.',
    },
    {
      id: 'nfp-4',
      title: 'Differentiating $\\sqrt{x}$',
      uses: [],
      body: 'Apply the power rule with $n = \\frac{1}{2}$:\n\n$$\\frac{d}{dx}\\left(x^{1/2}\\right) = \\frac{1}{2}x^{-1/2}$$',
    },
    {
      id: 'nfp-5',
      title: 'Rewriting the answer with a root',
      uses: [],
      body: 'Since $x^{-1/2} = \\frac{1}{\\sqrt{x}}$, this can also be written as:\n\n$$\\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}$$',
    },
    {
      id: 'nfp-6',
      title: 'The power rule works for any power',
      uses: [],
      body: 'Whatever the power, whole number, negative, or fractional, the same rule applies:\n\n$$\\frac{d}{dx}(x^n) = nx^{n-1}$$',
    },
  ],
  exercises: [
    {
      id: 'nfp-ex1',
      prompt: 'Differentiate $\\frac{1}{x^2}$ (write your answer as a power of $x$).',
      answer: '-2x^{-3}',
      workedSolution: [
        'Rewrite as a power:',
        '$$\\frac{1}{x^2} = x^{-2}$$',
        'Apply the power rule:',
        '$$\\frac{d}{dx}(x^{-2}) = -2x^{-3}$$',
      ],
    },
    {
      id: 'nfp-ex2',
      prompt: 'Differentiate $x^{1/3}$.',
      answer: '\\frac{1}{3}x^{-2/3}',
      workedSolution: ['Apply the power rule:', '$$\\frac{d}{dx}\\left(x^{1/3}\\right) = \\frac{1}{3}x^{-2/3}$$'],
    },
    {
      id: 'nfp-ex3',
      prompt: 'Differentiate $x^3 + \\frac{1}{x}$ (write $\\frac{1}{x}$ as a power first).',
      answer: '3x^2 - x^{-2}',
      workedSolution: [
        'Rewrite $\\frac{1}{x}$ as $x^{-1}$:',
        '$$x^3 + x^{-1}$$',
        'Differentiate term by term:',
        '$$3x^2 - x^{-2}$$',
      ],
    },
  ],
}
