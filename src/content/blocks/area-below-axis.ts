import type { Block } from '../../types'

export const areaBelowAxis: Block = {
  id: 'area-below-axis',
  title: 'Area below the axis',
  prerequisites: ['evaluating-definite-integrals'],
  steps: [
    {
      id: 'aba-1',
      title: 'A curve below the x-axis',
      uses: [],
      body: 'If a curve lies below the $x$-axis between $a$ and $b$, every value of $f(x)$ there is negative.',
    },
    {
      id: 'aba-2',
      title: 'The integral comes out negative',
      uses: [],
      body: 'Since the integral adds up $f(x)\\,dx$ strips, and each $f(x)$ is negative, the definite integral itself is negative. This is called "signed area".',
    },
    {
      id: 'aba-3',
      title: 'A worked example',
      uses: [],
      body: 'For $y = x$ between $x=-2$ and $x=0$ (where $y$ is negative):\n\n$$\\int_{-2}^{0} x\\,dx = \\left[\\frac{x^2}{2}\\right]_{-2}^{0} = 0 - 2 = -2$$',
    },
    {
      id: 'aba-4',
      title: 'Getting the actual geometric area',
      uses: [],
      body: 'If you want the actual (positive) area of the region, take the absolute value of the negative integral: here, the geometric area is $2$.',
    },
  ],
  exercises: [
    {
      id: 'aba-ex1',
      prompt: 'Work out $\\int_{-3}^{0} x\\,dx$.',
      answer: '-9/2',
      workedSolution: ['$$\\left[\\frac{x^2}{2}\\right]_{-3}^{0} = 0 - \\frac{9}{2} = -\\frac{9}{2}$$'],
    },
    {
      id: 'aba-ex2',
      prompt: 'What is the geometric area of the region in the previous question (the positive value)?',
      answer: '9/2',
      workedSolution: ['Take the absolute value of $-\\frac92$:', '$$\\frac{9}{2}$$'],
    },
    {
      id: 'aba-ex3',
      prompt: 'Work out $\\int_{-1}^{1} x^3\\,dx$ (an odd function, symmetric about the origin).',
      answer: '0',
      workedSolution: ['$$\\left[\\frac{x^4}{4}\\right]_{-1}^{1} = \\frac14-\\frac14 = 0$$'],
    },
  ],
}
