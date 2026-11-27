import type { Block } from '../../types'

export const gradientRiseOverRun: Block = {
  id: 'gradient-rise-over-run',
  title: 'Straight lines: gradient as rise over run',
  prerequisites: ['coordinates-and-graphs', 'negative-numbers'],
  steps: [
    {
      id: 'gr-1',
      title: 'What gradient means',
      uses: [],
      body: 'The gradient of a line tells you how steep it is: how much it goes up (or down) for every step across.',
    },
    {
      id: 'gr-2',
      title: 'Rise over run',
      uses: [],
      body: 'Gradient is calculated as "rise over run": the change in $y$ (rise) divided by the change in $x$ (run):\n\n$$\\text{gradient} = \\frac{\\text{rise}}{\\text{run}}$$',
    },
    {
      id: 'gr-3',
      title: 'Calculating gradient from two points',
      uses: [],
      body: 'For two points $(x_1, y_1)$ and $(x_2, y_2)$ on a line:\n\n$$\\text{gradient} = \\frac{y_2 - y_1}{x_2 - x_1}$$',
    },
    {
      id: 'gr-4',
      title: 'A worked example',
      uses: [],
      body: 'For the points $(1, 3)$ and $(4, 9)$:\n\n$$\\text{gradient} = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$$',
    },
    {
      id: 'gr-5',
      title: 'A positive gradient',
      uses: [],
      body: 'A positive gradient means the line goes up as you move right.',
    },
    {
      id: 'gr-6',
      title: 'A negative gradient',
      uses: ['negative-numbers'],
      body: 'A negative gradient means the line goes down as you move right. For example, a line through $(0,5)$ and $(2,1)$:\n\n$$\\text{gradient} = \\frac{1 - 5}{2 - 0} = \\frac{-4}{2} = -2$$',
    },
    {
      id: 'gr-7',
      title: 'A gradient of zero',
      uses: [],
      body: 'A horizontal line has a gradient of zero – it does not rise or fall at all as you move across.',
    },
  ],
  exercises: [
    {
      id: 'gr-ex1',
      prompt: 'Find the gradient between $(2, 3)$ and $(5, 9)$.',
      answer: '2',
      workedSolution: ['$$\\text{gradient} = \\frac{9 - 3}{5 - 2}$$', '$$\\text{gradient} = \\frac{6}{3} = 2$$'],
    },
    {
      id: 'gr-ex2',
      prompt: 'Find the gradient between $(0, 4)$ and $(2, 0)$.',
      answer: '-2',
      workedSolution: ['$$\\text{gradient} = \\frac{0 - 4}{2 - 0}$$', '$$\\text{gradient} = \\frac{-4}{2} = -2$$'],
    },
    {
      id: 'gr-ex3',
      prompt: 'Find the gradient between $(1, 1)$ and $(4, 1)$.',
      answer: '0',
      workedSolution: ['$$\\text{gradient} = \\frac{1 - 1}{4 - 1}$$', '$$\\text{gradient} = \\frac{0}{3} = 0$$'],
    },
  ],
}
