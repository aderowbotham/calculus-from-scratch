import type { Block } from '../../types'

export const derivativeFromFirstPrinciples: Block = {
  id: 'derivative-from-first-principles',
  title: 'The derivative from first principles',
  prerequisites: ['gradient-of-a-curve-at-a-point'],
  steps: [
    {
      id: 'dfp-1',
      title: 'Naming the result',
      uses: [],
      body: 'The limit from before has a name: the derivative of $f(x)$. It is written $f\'(x)$ (read "f prime of x"), and gives the gradient of the curve at any point $x$.',
    },
    {
      id: 'dfp-2',
      title: 'The definition',
      uses: [],
      body: 'The derivative from first principles is defined as:\n\n$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$',
    },
    {
      id: 'dfp-3',
      title: 'Working through the general method',
      uses: [],
      body: 'Here is this definition worked through in general, before applying it to a specific function.',
      video: {
        url: 'https://www.youtube.com/watch?v=9vKqVkMQHKk',
        title: 'The paradox of the derivative | Chapter 2, Essence of calculus | 3Blue1Brown',
        startSeconds: 482,
        endSeconds: 790,
      },
    },
    {
      id: 'dfp-4',
      title: "What 'from first principles' means",
      uses: [],
      body: 'Finding a derivative "from first principles" means using this limit definition directly, rather than using a shortcut formula. It proves the result from the basic idea, rather than assuming it.',
    },
    {
      id: 'dfp-5',
      title: 'The general method, step by step',
      uses: [],
      body: 'To find $f\'(x)$ from first principles: write $f(x+h)$, work out $f(x+h) - f(x)$, divide by $h$ and simplify, then take the limit as $h \\to 0$.',
    },
  ],
  exercises: [
    {
      id: 'dfp-ex1',
      prompt: 'For $f(x) = 5x$, what is $f(x+h) - f(x)$?',
      answer: '5h',
      workedSolution: ['$$f(x+h) - f(x) = 5(x+h) - 5x = 5h$$'],
    },
    {
      id: 'dfp-ex2',
      prompt: 'For $f(x) = 5x$, what is $\\frac{f(x+h) - f(x)}{h}$?',
      answer: '5',
      workedSolution: ['$$\\frac{f(x+h) - f(x)}{h} = \\frac{5h}{h} = 5$$'],
    },
    {
      id: 'dfp-ex3',
      prompt: "For $f(x) = 5x$, what is $f'(x)$?",
      answer: '5',
      workedSolution: [
        'Since $\\frac{f(x+h) - f(x)}{h} = 5$ for every $h$, the limit as $h \\to 0$ is also 5:',
        "$$f'(x) = 5$$",
      ],
    },
  ],
}
