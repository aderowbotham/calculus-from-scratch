import type { Block } from '../../types'

export const compositeFunctions: Block = {
  id: 'composite-functions',
  title: 'Composite functions',
  prerequisites: ['rates-of-change-real-world'],
  steps: [
    {
      id: 'cf-1',
      title: 'A function of a function',
      uses: [],
      body: 'A composite function applies one function to the result of another. If $y = (x+1)^2$, you first add 1 to $x$, then square the result.',
    },
    {
      id: 'cf-2',
      title: 'Inner and outer functions',
      uses: [],
      body: 'Split $y = (x+1)^2$ into an inner function $u = x+1$ and an outer function $y = u^2$.',
    },
    {
      id: 'cf-3',
      title: 'Notation',
      uses: [],
      body: 'If $f(x) = x^2$ and $g(x) = x+1$, the composite is written $f(g(x))$, meaning "apply $g$ first, then $f$".',
    },
    {
      id: 'cf-4',
      title: 'Another example',
      uses: [],
      body: 'For $y = \\sin(x^2)$, the inner function is $u = x^2$ and the outer function is $y = \\sin(u)$.',
    },
    {
      id: 'cf-5',
      title: 'Why this matters',
      uses: [],
      body: 'Many expressions in calculus are composite functions. Differentiating them needs a rule of its own: the chain rule.',
    },
  ],
  exercises: [
    {
      id: 'cf-ex1',
      prompt: 'For $y = (x+3)^2$, what is the inner function $u$?',
      answer: 'x + 3',
      workedSolution: ['Split the composite function:', '$$u = x + 3 \\qquad y = u^2$$'],
    },
    {
      id: 'cf-ex2',
      prompt: 'For $f(x) = x^3$ and $g(x) = 2x$, what is $f(g(x))$?',
      answer: '8x^3',
      workedSolution: ['$$f(g(x)) = (2x)^3 = 8x^3$$'],
    },
    {
      id: 'cf-ex3',
      prompt: 'For $y = \\sqrt{x+5}$, what is the inner function $u$?',
      answer: 'x + 5',
      workedSolution: ['$$u = x + 5 \\qquad y = \\sqrt{u}$$'],
    },
  ],
}
