import type { Block } from '../../types'

export const integratingPowers: Block = {
  id: 'integrating-powers',
  title: 'Integrating powers',
  prerequisites: ['indefinite-integrals', 'natural-log'],
  steps: [
    {
      id: 'ip-0',
      title: 'A worked reversal',
      uses: ['the-power-rule'],
      body: 'You know $\\frac{d}{dx}(x^5) = 5x^4$. So an antiderivative of $5x^4$ is $x^5$. Dividing out the $5$: an antiderivative of $x^4$ is $\\frac{x^5}{5}$.',
    },
    {
      id: 'ip-1',
      title: 'The reverse power rule',
      uses: [],
      body: 'In general, to integrate a power of $x$, raise the power by one and divide by the new power:\n\n$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad (n \\neq -1)$$',
    },
    {
      id: 'ip-2',
      title: 'A second example',
      uses: [],
      body: '$$\\int x^7\\,dx = \\frac{x^8}{8} + C$$',
    },
    {
      id: 'ip-3',
      title: 'Constant multiples and sums',
      uses: [],
      body: 'Just as with differentiation, constants can be pulled out and sums integrated term by term:\n\n$$\\int (6x^2 + 4x)\\,dx = 2x^3 + 2x^2 + C$$',
    },
    {
      id: 'ip-4',
      title: 'The special case of $\\frac{1}{x}$',
      uses: ['natural-log'],
      body: 'The reverse power rule breaks down for $n = -1$, since dividing by $n+1 = 0$ is not allowed. Instead:\n\n$$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$$',
    },
    {
      id: 'ip-5',
      title: 'Why the absolute value',
      uses: [],
      body: 'The absolute value is needed because $\\ln x$ is only defined for positive $x$, but $\\frac{1}{x}$ makes sense for negative $x$ too.',
    },
  ],
  exercises: [
    {
      id: 'ip-ex1',
      prompt: 'Find $\\int x^5\\,dx$ (include the $+C$).',
      answer: 'x^6/6 + C',
      workedSolution: ['$$\\int x^5\\,dx = \\frac{x^6}{6} + C$$'],
    },
    {
      id: 'ip-ex2',
      prompt: 'Find $\\int (4x^3 + 2x)\\,dx$ (include the $+C$).',
      answer: 'x^4 + x^2 + C',
      workedSolution: ['$$\\int (4x^3+2x)\\,dx = x^4+x^2+C$$'],
    },
    {
      id: 'ip-ex3',
      prompt: 'Find $\\int \\frac{3}{x}\\,dx$ (include the $+C$).',
      answer: '3\\ln(x) + C',
      workedSolution: ['$$\\int \\frac{3}{x}\\,dx = 3\\ln|x| + C$$'],
    },
  ],
}
