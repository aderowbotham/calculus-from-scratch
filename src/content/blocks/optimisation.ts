import type { Block } from '../../types'

export const optimisation: Block = {
  id: 'optimisation',
  title: 'Optimisation',
  prerequisites: ['constant-multiples-and-sums', 'stationary-points', 'max-or-min'],
  steps: [
    {
      id: 'opt-1',
      title: 'What optimisation means',
      uses: [],
      body: 'Optimisation problems ask for the best (biggest, smallest, cheapest, fastest) value of something, using calculus to find where it is maximised or minimised.',
    },
    {
      id: 'opt-2',
      title: 'Setting up a problem',
      uses: [],
      body: 'Suppose a rectangle has a perimeter of 20 metres. Writing one side as $x$, the other side is $10 - x$ (since the two pairs of sides add to 20).',
    },
    {
      id: 'opt-3',
      title: 'Writing the quantity to optimise',
      uses: [],
      body: 'The area is:\n\n$$A = x(10 - x) = 10x - x^2$$',
    },
    {
      id: 'opt-4',
      title: 'Differentiating',
      uses: ['constant-multiples-and-sums'],
      body: 'Differentiate $A$ with respect to $x$:\n\n$$\\frac{dA}{dx} = 10 - 2x$$',
    },
    {
      id: 'opt-5',
      title: 'Finding the stationary point',
      uses: ['stationary-points'],
      body: 'Set the derivative to zero:\n\n$$10 - 2x = 0 \\Rightarrow x = 5$$',
    },
    {
      id: 'opt-6',
      title: 'Checking it is a maximum',
      uses: ['max-or-min'],
      body: 'The second derivative is $\\frac{d^2A}{dx^2} = -2$, which is negative, so $x = 5$ gives a maximum area.',
    },
    {
      id: 'opt-7',
      title: 'The answer',
      uses: [],
      body: 'With $x = 5$, the other side is also $10 - 5 = 5$, so the rectangle with maximum area is a $5 \\times 5$ square, with area $25\\text{ m}^2$.',
    },
  ],
  exercises: [
    {
      id: 'opt-ex1',
      prompt: 'A rectangle has a perimeter of 40 m, so one side is $x$ and the other is $20 - x$. Write the area $A$ in terms of $x$.',
      answer: '20x - x^2',
      workedSolution: ['$$A = x(20 - x) = 20x - x^2$$'],
    },
    {
      id: 'opt-ex2',
      prompt: 'For $A = 20x - x^2$, find the value of $x$ that gives a stationary point.',
      answer: '10',
      workedSolution: ['$$\\frac{dA}{dx} = 20 - 2x$$', 'Set to zero:', '$$20 - 2x = 0 \\Rightarrow x = 10$$'],
    },
    {
      id: 'opt-ex3',
      prompt: 'For $A = 20x - x^2$, what is the maximum area (at $x = 10$)?',
      answer: '100',
      workedSolution: ['Substitute $x = 10$:', '$$A = 20 \\times 10 - 10^2 = 200 - 100 = 100$$'],
    },
  ],
}
