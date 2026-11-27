import type { Block } from '../../types'

export const chainRule: Block = {
  id: 'chain-rule',
  title: 'The chain rule',
  prerequisites: ['composite-functions', 'constant-multiples-and-sums'],
  steps: [
    {
      id: 'cr-2',
      title: 'A composite function to differentiate',
      uses: ['composite-functions'],
      body: 'How do you differentiate $y = (x+1)^2$? Let $u = x+1$, so $y = u^2$.',
    },
    {
      id: 'cr-3',
      title: 'Differentiating each part',
      uses: [],
      body: 'Differentiate each piece separately:\n\n$$\\frac{du}{dx} = 1 \\qquad \\frac{dy}{du} = 2u$$',
    },
    {
      id: 'cr-4',
      title: 'Multiplying them together',
      uses: [],
      body: 'Multiply and substitute $u = x+1$ back in:\n\n$$\\frac{dy}{dx} = 2u \\times 1 = 2(x+1)$$',
    },
    {
      id: 'cr-1',
      title: 'Naming the chain rule',
      uses: [],
      body: 'What you just did works for any composite function: multiply the derivative of the outer function by the derivative of the inner function. This is called the chain rule:\n\n$$\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}$$',
    },
    {
      id: 'cr-5',
      title: 'A second example',
      uses: [],
      body: 'For $y = (3x+2)^4$, let $u = 3x+2$:\n\n$$\\frac{du}{dx} = 3 \\qquad \\frac{dy}{du} = 4u^3$$\n\n$$\\frac{dy}{dx} = 4u^3 \\times 3 = 12(3x+2)^3$$',
    },
    {
      id: 'cr-6',
      title: 'A shortcut for powers of a linear expression',
      uses: [],
      body: 'For $(ax+b)^n$, the chain rule gives a quick pattern: differentiate as if it were $x^n$, then multiply by $a$ (the derivative of the inside):\n\n$$\\frac{d}{dx}(ax+b)^n = an(ax+b)^{n-1}$$',
    },
  ],
  exercises: [
    {
      id: 'cr-ex1',
      prompt: 'Differentiate $y = (x+4)^2$ using the chain rule.',
      answer: '2(x+4)',
      workedSolution: [
        'Let $u = x+4$:',
        '$$\\frac{du}{dx} = 1 \\qquad \\frac{dy}{du} = 2u$$',
        '$$\\frac{dy}{dx} = 2u \\times 1 = 2(x+4)$$',
      ],
    },
    {
      id: 'cr-ex2',
      prompt: 'Differentiate $y = (2x+1)^3$ using the chain rule.',
      answer: '6(2x+1)^2',
      workedSolution: [
        'Let $u = 2x+1$:',
        '$$\\frac{du}{dx} = 2 \\qquad \\frac{dy}{du} = 3u^2$$',
        '$$\\frac{dy}{dx} = 3u^2 \\times 2 = 6(2x+1)^2$$',
      ],
    },
    {
      id: 'cr-ex3',
      prompt: 'Differentiate $y = (5-x)^2$ using the chain rule.',
      answer: '-2(5-x)',
      workedSolution: [
        'Let $u = 5-x$:',
        '$$\\frac{du}{dx} = -1 \\qquad \\frac{dy}{du} = 2u$$',
        '$$\\frac{dy}{dx} = 2u \\times (-1) = -2(5-x)$$',
      ],
    },
  ],
}
