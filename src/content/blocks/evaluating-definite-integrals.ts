import type { Block } from '../../types'

export const evaluatingDefiniteIntegrals: Block = {
  id: 'evaluating-definite-integrals',
  title: 'Evaluating definite integrals',
  prerequisites: ['fundamental-theorem-of-calculus'],
  steps: [
    {
      id: 'edi-2',
      title: 'Step 1: find the antiderivative',
      uses: [],
      body: 'For $\\int_1^3 x^2\\,dx$, first find the antiderivative:\n\n$$F(x) = \\frac{x^3}{3}$$',
    },
    {
      id: 'edi-3',
      title: 'Step 2: substitute the limits',
      uses: [],
      body: 'Substitute the upper and lower limits:\n\n$$F(3) - F(1) = \\frac{3^3}{3} - \\frac{1^3}{3}$$',
    },
    {
      id: 'edi-4',
      title: 'Step 3: simplify',
      uses: [],
      body: '$$\\frac{27}{3} - \\frac{1}{3} = 9 - \\frac{1}{3} = \\frac{26}{3}$$',
    },
    {
      id: 'edi-1',
      title: 'Naming the notation',
      uses: [],
      body: 'What you just did is usually written using square brackets:\n\n$$\\int_{a}^{b} f(x)\\,dx = \\big[F(x)\\big]_{a}^{b} = F(b) - F(a)$$\n\nHere, $\\left[\\frac{x^3}{3}\\right]_1^3 = \\frac{26}{3}$, matching what you just calculated.',
    },
    {
      id: 'edi-5',
      title: 'No +C needed',
      uses: [],
      body: 'For a definite integral, the $+C$ cancels out when subtracting ($F(b)+C$ minus $F(a)+C$ leaves just $F(b)-F(a)$), so it is left out entirely.',
    },
  ],
  exercises: [
    {
      id: 'edi-ex1',
      prompt: 'Work out $\\int_0^2 x^2\\,dx$.',
      answer: '8/3',
      workedSolution: ['$$\\left[\\frac{x^3}{3}\\right]_0^2 = \\frac{8}{3}-0 = \\frac{8}{3}$$'],
    },
    {
      id: 'edi-ex2',
      prompt: 'Work out $\\int_1^2 3x^2\\,dx$.',
      answer: '7',
      workedSolution: ['$$\\big[x^3\\big]_1^2 = 8-1 = 7$$'],
    },
    {
      id: 'edi-ex3',
      prompt: 'Work out $\\int_0^3 (2x+1)\\,dx$.',
      answer: '12',
      workedSolution: ['$$\\big[x^2+x\\big]_0^3 = (9+3)-0 = 12$$'],
    },
  ],
}
