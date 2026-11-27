import type { Block } from '../../types'

export const limitsIntuitive: Block = {
  id: 'limits-intuitive',
  title: 'Limits: getting as close as we like',
  prerequisites: ['average-rate-of-change'],
  steps: [
    {
      id: 'li-2',
      title: 'A simple example',
      uses: [],
      body: 'Consider $\\frac{1}{x}$ as $x$ gets larger and larger: 1, 0.1, 0.01, 0.001, and so on. The value gets closer and closer to 0, without ever quite reaching it.',
    },
    {
      id: 'li-1',
      title: 'Naming the idea',
      uses: [],
      body: 'What you just saw is called a limit: it describes what value something gets closer and closer to, even if it never quite reaches it exactly.',
    },
    {
      id: 'li-3',
      title: 'An intuitive look at limits',
      uses: [],
      body: 'Here is the idea of a limit introduced with a worked example.',
      video: {
        url: 'https://www.youtube.com/watch?v=riXcZT2ICjA',
        title: 'Introduction to limits | Khan Academy',
      },
    },
    {
      id: 'li-4',
      title: 'Why limits matter here',
      uses: ['average-rate-of-change'],
      body: 'Earlier, you saw that picking two points closer together on a curve makes the secant line closer to just touching at one point. A limit lets us describe exactly what happens as that gap shrinks to nothing, without dividing by zero.',
    },
    {
      id: 'li-5',
      title: 'Approaching from both sides',
      uses: [],
      body: 'A limit can be approached from below (numbers just under the target) or above (numbers just over). If both sides approach the same value, that value is the limit.',
    },
  ],
  exercises: [
    {
      id: 'li-ex1',
      prompt: 'As $x$ gets closer and closer to 3, $2x$ gets closer and closer to what value?',
      answer: '6',
      workedSolution: ['As $x \\to 3$, $2x \\to 2 \\times 3$:', '$$2x \\to 6$$'],
    },
    {
      id: 'li-ex2',
      prompt: 'As $x$ gets closer and closer to 5, $x + 1$ gets closer and closer to what value?',
      answer: '6',
      workedSolution: ['As $x \\to 5$, $x + 1 \\to 5 + 1$:', '$$x + 1 \\to 6$$'],
    },
    {
      id: 'li-ex3',
      prompt: 'As $x$ gets larger and larger, $\\frac{10}{x}$ gets closer and closer to what value?',
      answer: '0',
      workedSolution: ['As $x$ grows without bound, $\\frac{10}{x}$ shrinks towards 0:', '$$\\frac{10}{x} \\to 0$$'],
    },
  ],
}
