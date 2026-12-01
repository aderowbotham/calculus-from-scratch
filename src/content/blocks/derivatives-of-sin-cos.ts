import type { Block } from '../../types'

export const derivativesOfSinCos: Block = {
  id: 'derivatives-of-sin-cos',
  title: 'Derivatives of $\\sin x$ and $\\cos x$',
  prerequisites: ['radians', 'chain-rule'],
  steps: [
    {
      id: 'dsc-0',
      title: 'Reading the gradient of $\\sin x$ from its graph',
      uses: ['stationary-points'],
      body: 'Look at the graph of $y = \\sin x$: at $x=0$ it is rising with gradient $1$, and at $x=\\frac{\\pi}{2}$ (its peak) it is momentarily flat, gradient $0$. These match $\\cos(0)=1$ and $\\cos\\left(\\frac{\\pi}{2}\\right)=0$ exactly.',
    },
    {
      id: 'dsc-1',
      title: 'The derivative of $\\sin x$',
      uses: [],
      body: 'This pattern holds everywhere. With angles measured in radians:\n\n$$\\frac{d}{dx}(\\sin x) = \\cos x$$',
    },
    {
      id: 'dsc-2',
      title: 'The derivative of $\\cos x$',
      uses: [],
      body: '$$\\frac{d}{dx}(\\cos x) = -\\sin x$$',
    },
    {
      id: 'dsc-3',
      title: 'Combining with the chain rule',
      uses: ['chain-rule'],
      body: 'For $\\sin(kx)$, use the chain rule with inner function $u = kx$:\n\n$$\\frac{d}{dx}\\big(\\sin(kx)\\big) = k\\cos(kx)$$',
    },
    {
      id: 'dsc-4',
      title: 'The same pattern for cosine',
      uses: [],
      body: '$$\\frac{d}{dx}\\big(\\cos(kx)\\big) = -k\\sin(kx)$$',
    },
    {
      id: 'dsc-5',
      title: 'A worked example',
      uses: [],
      body: 'For $y = \\sin(2x)$:\n\n$$\\frac{dy}{dx} = 2\\cos(2x)$$',
    },
  ],
  exercises: [
    {
      id: 'dsc-ex1',
      prompt: 'Differentiate $y = \\sin x$.',
      answer: '\\cos(x)',
      workedSolution: ['$$\\frac{dy}{dx} = \\cos x$$'],
    },
    {
      id: 'dsc-ex2',
      prompt: 'Differentiate $y = \\cos x$.',
      answer: '-\\sin(x)',
      workedSolution: ['$$\\frac{dy}{dx} = -\\sin x$$'],
    },
    {
      id: 'dsc-ex3',
      prompt: 'Differentiate $y = \\sin(3x)$.',
      answer: '3\\cos(3x)',
      workedSolution: ['Use the chain rule with $u = 3x$:', '$$\\frac{dy}{dx} = 3\\cos(3x)$$'],
    },
  ],
}
