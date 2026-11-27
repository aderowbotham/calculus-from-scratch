import type { Block } from '../../types'

export const gradientOfACurveAtAPoint: Block = {
  id: 'gradient-of-a-curve-at-a-point',
  title: 'Gradient of a curve at a point',
  prerequisites: ['limit-notation', 'average-rate-of-change'],
  steps: [
    {
      id: 'gp-1',
      title: 'The problem with a single point',
      uses: [],
      body: "Gradient needs two points (rise over run between them). But what is the gradient AT a single point on a curve, where there is only one point to use?",
    },
    {
      id: 'gp-2',
      title: 'The tangent line',
      uses: [],
      body: 'The tangent line touches the curve at exactly one point, without crossing it there, and has the same steepness as the curve at that point. The gradient of the curve at a point is defined as the gradient of its tangent line there.',
    },
    {
      id: 'gp-3',
      title: 'Secants approaching the tangent',
      uses: [],
      body: 'Here is the idea worked through: a secant line between two points, with the second point moving closer and closer to the first, approaching the tangent.',
      video: {
        url: 'https://www.youtube.com/watch?v=9vKqVkMQHKk',
        title: 'The paradox of the derivative | Chapter 2, Essence of calculus | 3Blue1Brown',
        startSeconds: 181,
        endSeconds: 482,
      },
    },
    {
      id: 'gp-4',
      title: 'Writing this as a limit',
      uses: [],
      body: 'Take a point $x$ and a second point a small distance $h$ away, at $x+h$. The secant line between them has gradient:\n\n$$\\frac{f(x+h) - f(x)}{h}$$',
    },
    {
      id: 'gp-5',
      title: 'Letting h shrink to zero',
      uses: ['limit-notation'],
      body: 'As $h$ gets closer and closer to 0, the second point slides towards the first, and the secant line gets closer and closer to the tangent line. The gradient of the curve at $x$ is the limit of the secant gradient as $h \\to 0$:\n\n$$\\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$',
    },
    {
      id: 'gp-6',
      title: 'Why we cannot just set h to 0',
      uses: [],
      body: 'Setting $h = 0$ directly would give $\\frac{0}{0}$, which is undefined. The limit lets us see what the expression approaches, without ever actually dividing by zero.',
    },
  ],
  exercises: [
    {
      id: 'gp-ex1',
      prompt: 'For $f(x) = x^2$, write down $f(x+h)$.',
      answer: '(x+h)^2',
      workedSolution: ['Put $(x+h)$ in place of $x$:', '$$f(x+h) = (x+h)^2$$'],
    },
    {
      id: 'gp-ex2',
      prompt: 'For $f(x) = x^2$, what is $f(x+h) - f(x)$?',
      answer: '(x+h)^2 - x^2',
      workedSolution: ['$$f(x+h) - f(x) = (x+h)^2 - x^2$$'],
    },
    {
      id: 'gp-ex3',
      prompt: 'For $f(x) = 3x$, what is $\\frac{f(x+h) - f(x)}{h}$?',
      answer: '3',
      workedSolution: [
        '$$f(x+h) - f(x) = 3(x+h) - 3x = 3h$$',
        '$$\\frac{f(x+h) - f(x)}{h} = \\frac{3h}{h} = 3$$',
      ],
    },
  ],
}
