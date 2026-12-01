import type { Block } from '../../types'

export const quotientRule: Block = {
  id: 'quotient-rule',
  title: 'The quotient rule',
  prerequisites: ['product-rule', 'chain-rule'],
  steps: [
    {
      id: 'qr-1',
      title: 'Writing a quotient as a product',
      uses: [],
      body: 'A quotient $\\frac{u(x)}{v(x)}$ can be rewritten as a product: $u(x) \\cdot v(x)^{-1}$.',
    },
    {
      id: 'qr-2',
      title: 'Differentiating $v^{-1}$ with the chain rule',
      uses: ['chain-rule'],
      body: 'Using the chain rule, since the inner function is $v$ and the outer function raises it to the power $-1$:\n\n$$\\frac{d}{dx}\\big(v^{-1}\\big) = -v^{-2}v\' = -\\frac{v\'}{v^2}$$',
    },
    {
      id: 'qr-3',
      title: 'Applying the product rule',
      uses: ['product-rule'],
      body: 'Apply the product rule to $u \\cdot v^{-1}$:\n\n$$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = u\'v^{-1} + u\\left(-\\frac{v\'}{v^2}\\right) = \\frac{u\'}{v} - \\frac{uv\'}{v^2}$$',
    },
    {
      id: 'qr-4',
      title: 'Combining over one denominator',
      uses: [],
      body: 'Writing both terms over $v^2$ gives the quotient rule:\n\n$$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{u\'v - uv\'}{v^2}$$',
    },
    {
      id: 'qr-5',
      title: 'A worked example',
      uses: [],
      body: 'For $y = \\frac{x}{x+1}$, let $u = x$ and $v = x+1$:\n\n$$u\' = 1 \\qquad v\' = 1$$\n\n$$\\frac{dy}{dx} = \\frac{1 \\times (x+1) - x \\times 1}{(x+1)^2} = \\frac{1}{(x+1)^2}$$',
    },
  ],
  exercises: [
    {
      id: 'qr-ex1',
      prompt: 'Use the quotient rule to differentiate $y = \\frac{x}{x+2}$.',
      answer: '\\frac{2}{(x+2)^2}',
      workedSolution: [
        'Let $u = x, v = x+2$:',
        '$$u\' = 1 \\qquad v\' = 1$$',
        '$$\\frac{dy}{dx} = \\frac{(x+2) - x}{(x+2)^2} = \\frac{2}{(x+2)^2}$$',
      ],
    },
    {
      id: 'qr-ex2',
      prompt: 'Use the quotient rule to differentiate $y = \\frac{x^2}{x+1}$.',
      answer: '\\frac{x^2 + 2x}{(x+1)^2}',
      workedSolution: [
        'Let $u = x^2, v = x+1$:',
        '$$u\' = 2x \\qquad v\' = 1$$',
        '$$\\frac{dy}{dx} = \\frac{2x(x+1) - x^2}{(x+1)^2} = \\frac{x^2 + 2x}{(x+1)^2}$$',
      ],
    },
    {
      id: 'qr-ex3',
      prompt: 'For $y = \\frac{1}{x+3}$, use the quotient rule (with $u = 1$) to find $\\frac{dy}{dx}$.',
      answer: '-\\frac{1}{(x+3)^2}',
      workedSolution: [
        'Let $u = 1, v = x+3$:',
        '$$u\' = 0 \\qquad v\' = 1$$',
        '$$\\frac{dy}{dx} = \\frac{0 \\times (x+3) - 1 \\times 1}{(x+3)^2} = -\\frac{1}{(x+3)^2}$$',
      ],
    },
  ],
}
