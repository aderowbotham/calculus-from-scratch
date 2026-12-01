import type { Block } from '../../types'

export const derivativeNotation: Block = {
  id: 'derivative-notation',
  title: "Derivative notation: $f'(x)$ and $\\frac{dy}{dx}$",
  prerequisites: ['derivative-of-x-squared'],
  steps: [
    {
      id: 'dno-1',
      title: 'Two common notations',
      uses: [],
      body: 'The derivative can be written in more than one way. Two of the most common are $f\'(x)$ and $\\frac{dy}{dx}$ – they mean exactly the same thing.',
    },
    {
      id: 'dno-2',
      title: "$f'(x)$ notation",
      uses: [],
      body: 'If $f(x)$ is the function, $f\'(x)$ (read "f prime of x") is its derivative – the gradient of the curve at $x$.',
    },
    {
      id: 'dno-3',
      title: '$\\frac{dy}{dx}$ notation',
      uses: [],
      body: 'If $y = f(x)$, the derivative can also be written $\\frac{dy}{dx}$ (read "dee y by dee x"), meaning the rate of change of $y$ with respect to $x$. It is not a fraction being divided, even though it looks like one – it is a single piece of notation for the derivative.',
    },
    {
      id: 'dno-4',
      title: 'Seeing both notations in use',
      uses: [],
      body: 'Here is the derivative introduced using both notations.',
      video: {
        url: 'https://www.youtube.com/watch?v=N2PpRnFqnqY',
        title: 'Derivative as a concept | Khan Academy',
        startSeconds: 260,
      },
    },
    {
      id: 'dno-5',
      title: 'Choosing which to use',
      uses: [],
      body: "$f'(x)$ is often used when working directly with function notation. $\\frac{dy}{dx}$ is often used when working with an equation like $y = x^2$. Both describe the same derivative.",
    },
    {
      id: 'dno-6',
      title: 'Applying it to $x^2$',
      uses: ['derivative-of-x-squared'],
      body: 'For $y = x^2$, you already found that the derivative is $2x$. In the two notations:\n\n$$f\'(x) = 2x \\qquad \\text{or equivalently} \\qquad \\frac{dy}{dx} = 2x$$',
    },
  ],
  exercises: [
    {
      id: 'dno-ex1',
      prompt: 'If $y = x^2$, what is $\\frac{dy}{dx}$?',
      answer: '2x',
      workedSolution: ['$$\\frac{dy}{dx} = 2x$$'],
    },
    {
      id: 'dno-ex2',
      prompt: "If $f(x) = x^2$ and $f'(x) = 2x$, what is $f'(5)$?",
      answer: '10',
      workedSolution: ['Put 5 in place of $x$:', "$$f'(5) = 2 \\times 5 = 10$$"],
    },
    {
      id: 'dno-ex3',
      prompt: 'If $y = x^2$ and $\\frac{dy}{dx} = 2x$, what is $\\frac{dy}{dx}$ when $x = -3$?',
      answer: '-6',
      workedSolution: ['Put $-3$ in place of $x$:', '$$\\frac{dy}{dx} = 2 \\times (-3) = -6$$'],
    },
  ],
}
