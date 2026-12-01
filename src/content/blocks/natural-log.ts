import type { Block } from '../../types'

export const naturalLog: Block = {
  id: 'natural-log',
  title: 'Natural logarithm $\\ln x$ and its derivative',
  prerequisites: ['derivative-of-e-x', 'chain-rule'],
  steps: [
    {
      id: 'nl-1',
      title: 'The natural logarithm',
      uses: [],
      body: '$\\ln x$ (the natural logarithm) is the inverse of $e^x$: it answers the question "$e$ to what power gives $x$?"',
    },
    {
      id: 'nl-2',
      title: 'The derivative of $\\ln x$',
      uses: [],
      body: 'The derivative of $\\ln x$ is:\n\n$$\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$$',
    },
    {
      id: 'nl-3',
      title: 'A useful property',
      uses: [],
      body: 'A log of a product splits into a sum: $\\ln(kx) = \\ln k + \\ln x$. Since $\\ln k$ is just a constant, differentiating $\\ln(kx)$ gives the same result as differentiating $\\ln x$:\n\n$$\\frac{d}{dx}\\big(\\ln(kx)\\big) = \\frac{1}{x}$$',
    },
    {
      id: 'nl-4',
      title: 'Combining with the chain rule',
      uses: ['chain-rule'],
      body: 'For $\\ln(f(x))$ where $f(x)$ is not just a constant multiple of $x$, use the chain rule:\n\n$$\\frac{d}{dx}\\big(\\ln(f(x))\\big) = \\frac{f\'(x)}{f(x)}$$',
    },
    {
      id: 'nl-5',
      title: 'A worked example',
      uses: [],
      body: 'For $y = \\ln(x^2+1)$, let $f(x) = x^2+1$, so $f\'(x) = 2x$:\n\n$$\\frac{dy}{dx} = \\frac{2x}{x^2+1}$$',
    },
  ],
  exercises: [
    {
      id: 'nl-ex1',
      prompt: 'Differentiate $y = \\ln x$.',
      answer: '1/x',
      workedSolution: ['$$\\frac{dy}{dx} = \\frac{1}{x}$$'],
    },
    {
      id: 'nl-ex2',
      prompt: 'Differentiate $y = \\ln(5x)$.',
      answer: '1/x',
      workedSolution: ['A constant factor inside $\\ln$ does not change the derivative:', '$$\\frac{dy}{dx} = \\frac{1}{x}$$'],
    },
    {
      id: 'nl-ex3',
      prompt: 'Differentiate $y = \\ln(3x+2)$ using the chain rule.',
      answer: '3/(3x+2)',
      workedSolution: ['Let $f(x) = 3x+2$, so $f\'(x) = 3$:', '$$\\frac{dy}{dx} = \\frac{3}{3x+2}$$'],
    },
  ],
}
