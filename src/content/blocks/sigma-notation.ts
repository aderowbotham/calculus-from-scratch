import type { Block } from '../../types'

export const sigmaNotation: Block = {
  id: 'sigma-notation',
  title: 'Sigma notation',
  prerequisites: ['derivatives-of-sin-cos'],
  steps: [
    {
      id: 'sn-1',
      title: 'Writing a long sum compactly',
      uses: [],
      body: 'Sigma notation uses the Greek letter $\\Sigma$ to write a long sum compactly. $\\sum_{i=1}^{n} i$ means "add up $i$ for every whole number from $1$ to $n$".',
    },
    {
      id: 'sn-2',
      title: 'A worked example',
      uses: [],
      body: '$$\\sum_{i=1}^{4} i = 1 + 2 + 3 + 4 = 10$$',
    },
    {
      id: 'sn-3',
      title: 'Summing a formula',
      uses: [],
      body: 'The terms being added can be any formula in $i$. For example:\n\n$$\\sum_{i=1}^{3} i^2 = 1^2 + 2^2 + 3^2 = 14$$',
    },
    {
      id: 'sn-4',
      title: 'Constants inside a sum',
      uses: [],
      body: 'If every term is multiplied by the same constant, it can be pulled outside the sum:\n\n$$\\sum_{i=1}^{n} k \\cdot f(i) = k\\sum_{i=1}^{n} f(i)$$',
    },
    {
      id: 'sn-5',
      title: 'Why this matters',
      uses: [],
      body: 'Sigma notation is the tool used to add up many thin rectangles when approximating the area under a curve.',
    },
  ],
  exercises: [
    {
      id: 'sn-ex1',
      prompt: 'Work out $\\sum_{i=1}^{5} i$.',
      answer: '15',
      workedSolution: ['$$\\sum_{i=1}^{5} i = 1+2+3+4+5 = 15$$'],
    },
    {
      id: 'sn-ex2',
      prompt: 'Work out $\\sum_{i=1}^{3} 2i$.',
      answer: '12',
      workedSolution: ['$$\\sum_{i=1}^{3} 2i = 2+4+6 = 12$$'],
    },
    {
      id: 'sn-ex3',
      prompt: 'Work out $\\sum_{i=1}^{4} i^2$.',
      answer: '30',
      workedSolution: ['$$\\sum_{i=1}^{4} i^2 = 1+4+9+16 = 30$$'],
    },
  ],
}
