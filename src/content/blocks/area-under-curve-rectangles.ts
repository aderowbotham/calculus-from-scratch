import type { Block } from '../../types'

export const areaUnderCurveRectangles: Block = {
  id: 'area-under-curve-rectangles',
  title: 'Area under a curve: approximating with rectangles',
  prerequisites: ['sigma-notation'],
  steps: [
    {
      id: 'aur-1',
      title: 'The problem: area under a curve',
      uses: [],
      body: 'How do you find the exact area between a curve $y = f(x)$ and the $x$-axis, between $x = a$ and $x = b$? Unlike a rectangle or triangle, there is no simple formula for a curved shape.',
    },
    {
      id: 'aur-2',
      title: 'Approximating with rectangles',
      uses: [],
      body: 'One way to estimate the area is to slice the region into thin rectangles, each with the same width, and add up their areas.',
    },
    {
      id: 'aur-3',
      title: 'Setting up the rectangles',
      uses: [],
      body: 'Split the interval from $a$ to $b$ into $n$ equal strips, each of width $\\Delta x = \\frac{b-a}{n}$. The height of each rectangle is the value of $f(x)$ at that strip.',
    },
    {
      id: 'aur-4',
      title: 'Writing the total with sigma notation',
      uses: ['sigma-notation'],
      body: 'The estimated area is the sum of all the rectangle areas:\n\n$$\\text{Area} \\approx \\sum_{i=1}^{n} f(x_i)\\,\\Delta x$$',
    },
    {
      id: 'aur-5',
      title: 'More rectangles, better estimate',
      uses: [],
      body: 'Thin, narrow rectangles fit the curve more closely than a few wide ones. As the number of rectangles $n$ increases (and $\\Delta x$ shrinks), the estimate gets closer to the true area.',
    },
  ],
  exercises: [
    {
      id: 'aur-ex1',
      prompt:
        'Using 4 rectangles of width 1 to estimate the area under $y = x$ between $x=0$ and $x=4$, using the left edge height of each strip (heights $0,1,2,3$), what is the estimated area?',
      answer: '6',
      workedSolution: ['Heights are $0,1,2,3$, each width $1$:', '$$0+1+2+3 = 6$$'],
    },
    {
      id: 'aur-ex2',
      prompt: 'Using the right edge heights instead ($1,2,3,4$), what is the estimated area?',
      answer: '10',
      workedSolution: ['$$1+2+3+4 = 10$$'],
    },
    {
      id: 'aur-ex3',
      prompt: 'The exact area under $y=x$ from $0$ to $4$ is a triangle. What is its area?',
      answer: '8',
      workedSolution: ['The region is a right triangle with base $4$ and height $4$:', '$$\\text{Area} = \\frac12 \\times 4 \\times 4 = 8$$'],
    },
  ],
}
