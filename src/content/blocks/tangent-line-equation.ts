import type { Block } from '../../types'

export const tangentLineEquation: Block = {
  id: 'tangent-line-equation',
  title: 'Gradient at a point and the equation of a tangent line',
  prerequisites: ['the-power-rule', 'equation-of-a-straight-line'],
  steps: [
    {
      id: 'tle-1',
      title: 'Finding the gradient at a specific point',
      uses: ['the-power-rule'],
      body: 'The derivative $\\frac{dy}{dx}$ gives a formula for the gradient at any point on the curve. To find the gradient at one particular point, substitute its $x$-value into the derivative.',
    },
    {
      id: 'tle-2',
      title: 'A worked example',
      uses: [],
      body: 'For $y = x^2$, the derivative is $\\frac{dy}{dx} = 2x$. At the point where $x = 3$:\n\n$$\\frac{dy}{dx} = 2 \\times 3 = 6$$\n\nSo the gradient of the curve at $x = 3$ is $6$.',
    },
    {
      id: 'tle-3',
      title: 'The tangent line at a point',
      uses: [],
      body: 'The tangent line at a point on a curve is the straight line that touches the curve there and has the same gradient as the curve at that point.',
    },
    {
      id: 'tle-4',
      title: 'Finding the point on the curve',
      uses: [],
      body: 'For $y = x^2$ at $x = 3$: $y = 3^2 = 9$, so the tangent touches the curve at $(3, 9)$.',
    },
    {
      id: 'tle-5',
      title: 'Writing the equation of the tangent',
      uses: ['equation-of-a-straight-line'],
      body: 'Using $y = mx + c$ with gradient $m = 6$ through the point $(3, 9)$:\n\n$$9 = 6 \\times 3 + c$$\n\nso $c = -9$, giving the tangent line:\n\n$$y = 6x - 9$$',
    },
  ],
  exercises: [
    {
      id: 'tle-ex1',
      prompt: 'For $y = x^2$, what is the gradient at $x = 4$?',
      answer: '8',
      workedSolution: ['$$\\frac{dy}{dx} = 2x$$', 'At $x = 4$:', '$$\\frac{dy}{dx} = 2 \\times 4 = 8$$'],
    },
    {
      id: 'tle-ex2',
      prompt: 'For $y = x^3$, what is the gradient at $x = 2$?',
      answer: '12',
      workedSolution: ['$$\\frac{dy}{dx} = 3x^2$$', 'At $x = 2$:', '$$\\frac{dy}{dx} = 3 \\times 2^2 = 12$$'],
    },
    {
      id: 'tle-ex3',
      prompt: 'For $y = x^2$, the tangent at $x = 1$ has gradient $2$ and passes through $(1, 1)$. What is $c$ in $y = 2x + c$?',
      answer: '-1',
      workedSolution: ['Substitute the point into $y = 2x + c$:', '$$1 = 2 \\times 1 + c$$', '$$c = -1$$'],
    },
  ],
}
