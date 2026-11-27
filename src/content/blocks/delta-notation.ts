import type { Block } from '../../types'

export const deltaNotation: Block = {
  id: 'delta-notation',
  title: 'Delta notation for change in',
  prerequisites: ['gradient-as-rate-of-change', 'negative-numbers'],
  steps: [
    {
      id: 'dn-1',
      title: 'What delta means',
      uses: [],
      body: 'The Greek letter $\\Delta$ (delta) means "change in". $\\Delta x$ means "the change in $x$", not $\\Delta$ multiplied by $x$.',
    },
    {
      id: 'dn-2',
      title: 'Writing a change',
      uses: [],
      body: 'If $x$ goes from 2 to 5, the change in $x$ is:\n\n$$\\Delta x = 5 - 2 = 3$$',
    },
    {
      id: 'dn-3',
      title: 'Change can be negative',
      uses: ['negative-numbers'],
      body: 'If a quantity decreases, $\\Delta$ is negative. If $y$ goes from 8 to 3:\n\n$$\\Delta y = 3 - 8 = -5$$',
    },
    {
      id: 'dn-4',
      title: 'Delta in gradient',
      uses: ['gradient-as-rate-of-change'],
      body: 'Gradient can be written using delta notation: the change in $y$ divided by the change in $x$:\n\n$$\\text{gradient} = \\frac{\\Delta y}{\\Delta x}$$',
      video: {
        url: 'https://www.youtube.com/watch?v=Iqws-qzyZwc',
        title: 'Slope and rate of change | Khan Academy',
      },
    },
    {
      id: 'dn-5',
      title: 'Why this notation is useful',
      uses: [],
      body: 'Delta notation lets you talk about "the change in any quantity" without naming the specific numbers – useful once gradients and rates of change get more general.',
    },
  ],
  exercises: [
    {
      id: 'dn-ex1',
      prompt: 'If $x$ goes from 3 to 10, what is $\\Delta x$?',
      answer: '7',
      workedSolution: ['$$\\Delta x = 10 - 3 = 7$$'],
    },
    {
      id: 'dn-ex2',
      prompt: 'If $y$ goes from 12 to 4, what is $\\Delta y$?',
      answer: '-8',
      workedSolution: ['$$\\Delta y = 4 - 12 = -8$$'],
    },
    {
      id: 'dn-ex3',
      prompt: 'A line has $\\Delta y = 6$ and $\\Delta x = 3$. What is its gradient?',
      answer: '2',
      workedSolution: ['$$\\text{gradient} = \\frac{\\Delta y}{\\Delta x} = \\frac{6}{3} = 2$$'],
    },
  ],
}
