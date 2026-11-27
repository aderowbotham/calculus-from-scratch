import type { Block } from '../../types'

export const fromRectanglesToIntegral: Block = {
  id: 'from-rectangles-to-integral',
  title: 'From rectangles to the integral',
  prerequisites: ['area-under-curve-rectangles', 'limits-intuitive'],
  steps: [
    {
      id: 'fri-1',
      title: 'Taking the limit',
      uses: ['limits-intuitive'],
      body: 'As the number of rectangles $n$ grows without bound, and each width $\\Delta x$ shrinks towards $0$, the sum of rectangle areas approaches the exact area under the curve.',
    },
    {
      id: 'fri-2',
      title: 'The integral sign',
      uses: [],
      body: 'This limit is written using an elongated S, $\\int$, which stands for the same idea as $\\Sigma$: adding up infinitely many infinitely thin pieces.',
    },
    {
      id: 'fri-3',
      title: 'The definite integral',
      uses: [],
      body: 'The exact area under $y = f(x)$ between $x=a$ and $x=b$ is written:\n\n$$\\int_{a}^{b} f(x)\\,dx$$',
    },
    {
      id: 'fri-4',
      title: 'What dx means',
      uses: [],
      body: '$dx$ represents the width of each infinitely thin strip, the limit of $\\Delta x$ as it shrinks to $0$. It shows which variable the area is being swept across.',
    },
    {
      id: 'fri-5',
      title: 'Reading the notation',
      uses: [],
      body: 'The numbers $a$ and $b$ are called the limits of integration: $a$ is where the area starts, $b$ is where it ends.',
    },
  ],
  exercises: [
    {
      id: 'fri-ex1',
      prompt: 'Using the exact triangle area from before, what is $\\int_0^4 x\\,dx$?',
      answer: '8',
      workedSolution: [
        'This integral is the exact area under $y=x$ from $0$ to $4$, the triangle area found earlier:',
        '$$\\int_0^4 x\\,dx = 8$$',
      ],
    },
    {
      id: 'fri-ex2',
      prompt: 'What is $\\int_0^2 x\\,dx$ (the area of the triangle with base 2 and height 2)?',
      answer: '2',
      workedSolution: ['$$\\int_0^2 x\\,dx = \\frac12 \\times 2 \\times 2 = 2$$'],
    },
    {
      id: 'fri-ex3',
      prompt: 'What is $\\int_1^1 x\\,dx$ (the area over an interval of zero width)?',
      answer: '0',
      workedSolution: ['An interval with no width encloses no area:', '$$\\int_1^1 x\\,dx = 0$$'],
    },
  ],
}
