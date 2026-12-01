import type { Block } from '../../types'

export const equationOfAStraightLine: Block = {
  id: 'equation-of-a-straight-line',
  title: 'Equation of a straight line: $y = mx + c$',
  prerequisites: ['gradient-rise-over-run'],
  steps: [
    {
      id: 'eql-0',
      title: 'A worked example',
      uses: ['gradient-rise-over-run'],
      body: 'A line with gradient $3$ that crosses the $y$-axis at $y=2$ can be written as $y = 3x + 2$: starting at $2$, then going up $3$ for every step across, matching the gradient.',
    },
    {
      id: 'eql-1',
      title: 'The form $y = mx + c$',
      uses: [],
      body: 'Any straight line can be written this way, as $y = mx + c$: $m$ is the gradient of the line, and $c$ is the value of $y$ where the line crosses the $y$-axis. In the example above, $m=3$ and $c=2$.',
    },
    {
      id: 'eql-2',
      title: 'Reading off gradient and intercept',
      uses: [],
      body: 'For the line $y = 5x - 3$, the gradient is $m = 5$ and the line crosses the $y$-axis at $c = -3$.',
    },
    {
      id: 'eql-3',
      title: 'Finding c from a gradient and a point',
      uses: ['gradient-rise-over-run'],
      body: 'If you know the gradient and one point on the line, you can find $c$. For a line with gradient $3$ passing through $(2, 8)$, substitute into $y = mx + c$:\n\n$$8 = 3 \\times 2 + c$$\n\nso $c = 2$.',
    },
    {
      id: 'eql-4',
      title: 'Writing the full equation',
      uses: [],
      body: 'The line with gradient $3$ through $(2, 8)$ is:\n\n$$y = 3x + 2$$',
    },
    {
      id: 'eql-5',
      title: 'Why this matters for calculus',
      uses: [],
      body: 'Soon you will find the gradient of a curve at a single point. Writing the tangent line at that point uses exactly this $y = mx + c$ form.',
    },
  ],
  exercises: [
    {
      id: 'eql-ex1',
      prompt: 'A line has gradient $4$ and y-intercept $c = 3$. What is $y$ when $x = 2$?',
      answer: '11',
      workedSolution: ['Substitute into $y = mx + c$:', '$$y = 4 \\times 2 + 3 = 11$$'],
    },
    {
      id: 'eql-ex2',
      prompt: 'A line has gradient $2$ and passes through $(3, 10)$. What is $c$?',
      answer: '4',
      workedSolution: ['Substitute into $y = mx + c$:', '$$10 = 2 \\times 3 + c$$', '$$c = 4$$'],
    },
    {
      id: 'eql-ex3',
      prompt: 'For the line $y = 5x - 1$, what is $y$ when $x = 0$?',
      answer: '-1',
      workedSolution: ['Substitute $x = 0$:', '$$y = 5 \\times 0 - 1 = -1$$'],
    },
  ],
}
