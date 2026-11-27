import type { Block } from '../../types'

export const productRule: Block = {
  id: 'product-rule',
  title: 'The product rule',
  prerequisites: ['constant-multiples-and-sums'],
  steps: [
    {
      id: 'pr-6',
      title: 'A worked example by expanding first',
      uses: ['constant-multiples-and-sums'],
      body: 'For $y = x^2(x+1)$, you could expand first, $y = x^3 + x^2$, then differentiate directly:\n\n$$\\frac{dy}{dx} = 3x^2 + 2x$$',
    },
    {
      id: 'pr-2',
      title: 'A shortcut without expanding',
      uses: [],
      body: 'Expanding works here, but not every product can be expanded so easily. Let $u = x^2$ and $v = x+1$ for the same $y = x^2(x+1)$.',
    },
    {
      id: 'pr-3',
      title: 'Differentiating each part',
      uses: [],
      body: '$$u\' = 2x \\qquad v\' = 1$$',
    },
    {
      id: 'pr-1',
      title: 'The product rule',
      uses: [],
      body: 'Multiply using the product rule:\n\n$$\\frac{d}{dx}\\big(u(x)v(x)\\big) = u\'(x)v(x) + u(x)v\'(x)$$\n\nSo:\n\n$$\\frac{dy}{dx} = u\'v + uv\' = 2x(x+1) + x^2(1)$$',
    },
    {
      id: 'pr-5',
      title: 'Simplifying',
      uses: [],
      body: 'Expand and collect like terms:\n\n$$\\frac{dy}{dx} = 2x^2 + 2x + x^2 = 3x^2 + 2x$$\n\nThe same answer as expanding first.',
    },
  ],
  exercises: [
    {
      id: 'pr-ex1',
      prompt: 'Use the product rule to differentiate $y = x(x+3)$.',
      answer: '2x + 3',
      workedSolution: [
        'Let $u = x, v = x+3$:',
        '$$u\' = 1 \\qquad v\' = 1$$',
        '$$\\frac{dy}{dx} = u\'v + uv\' = (x+3) + x = 2x + 3$$',
      ],
    },
    {
      id: 'pr-ex2',
      prompt: 'Use the product rule to differentiate $y = x^2(2x+1)$.',
      answer: '6x^2 + 2x',
      workedSolution: [
        'Let $u = x^2, v = 2x+1$:',
        '$$u\' = 2x \\qquad v\' = 2$$',
        '$$\\frac{dy}{dx} = 2x(2x+1) + x^2(2) = 6x^2 + 2x$$',
      ],
    },
    {
      id: 'pr-ex3',
      prompt: 'Use the product rule to differentiate $y = (x+1)(x+2)$.',
      answer: '2x + 3',
      workedSolution: [
        'Let $u = x+1, v = x+2$:',
        '$$u\' = 1 \\qquad v\' = 1$$',
        '$$\\frac{dy}{dx} = (x+2) + (x+1) = 2x + 3$$',
      ],
    },
  ],
}
