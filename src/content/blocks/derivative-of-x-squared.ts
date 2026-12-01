import type { Block } from '../../types'

export const derivativeOfXSquared: Block = {
  id: 'derivative-of-x-squared',
  title: 'Derivative of x squared from first principles',
  prerequisites: ['derivative-from-first-principles', 'expanding-brackets', 'simplifying-and-cancelling'],
  steps: [
    {
      id: 'dx2-1',
      title: 'Start from the definition',
      uses: ['derivative-from-first-principles'],
      body: 'Recall the definition of the derivative from first principles:\n\n$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$',
    },
    {
      id: 'dx2-2',
      title: 'Write down $f(x+h)$',
      uses: [],
      body: 'Our function is $f(x) = x^2$, so put $(x+h)$ in place of $x$:\n\n$$f(x+h) = (x+h)^2$$',
    },
    {
      id: 'dx2-3',
      title: 'Put it into the definition',
      uses: [],
      body: 'Substituting $f(x+h) = (x+h)^2$ and $f(x) = x^2$ into the definition:\n\n$$f\'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h}$$',
    },
    {
      id: 'dx2-4',
      title: 'Expand the bracket $(x+h)^2$',
      uses: ['expanding-brackets'],
      body: 'Expand $(x+h)^2$:\n\n$$(x+h)^2 = x^2 + 2xh + h^2$$',
    },
    {
      id: 'dx2-5',
      title: 'Simplify the top',
      uses: [],
      body: 'Substitute the expansion back in. The two $x^2$ terms cancel:\n\n$$f\'(x) = \\lim_{h \\to 0} \\frac{x^2 + 2xh + h^2 - x^2}{h} = \\lim_{h \\to 0} \\frac{2xh + h^2}{h}$$',
    },
    {
      id: 'dx2-6',
      title: 'Divide by h and cancel',
      uses: ['simplifying-and-cancelling'],
      body: 'Every term on top has a factor of $h$, so divide through:\n\n$$\\lim_{h \\to 0} \\frac{2xh + h^2}{h} = \\lim_{h \\to 0} (2x + h)$$',
    },
    {
      id: 'dx2-7',
      title: 'Take the limit as $h$ approaches $0$',
      uses: [],
      body: 'As $h$ gets closer and closer to 0, $2x + h$ gets closer and closer to $2x$ (the $h$ term vanishes):\n\n$$f\'(x) = 2x$$\n\nThis is the derivative of $x^2$, found entirely from first principles.',
    },
  ],
  exercises: [
    {
      id: 'dx2-ex1',
      prompt: 'What is the derivative of $f(x) = x^2$?',
      answer: '2x',
      workedSolution: ['From first principles, the derivative of $x^2$ is:', "$$f'(x) = 2x$$"],
    },
    {
      id: 'dx2-ex2',
      prompt: "Using $f'(x) = 2x$, what is the gradient of $f(x) = x^2$ at $x = 3$?",
      answer: '6',
      workedSolution: ["Put 3 in place of $x$ in $f'(x) = 2x$:", "$$f'(3) = 2 \\times 3 = 6$$"],
    },
    {
      id: 'dx2-ex3',
      prompt: 'Work out $\\frac{(x+h)^2 - x^2}{h}$.',
      answer: '2x + h',
      workedSolution: [
        'Expand the top:',
        '$$(x+h)^2 - x^2 = 2xh + h^2$$',
        'Divide by $h$:',
        '$$\\frac{2xh + h^2}{h} = 2x + h$$',
      ],
    },
  ],
}
