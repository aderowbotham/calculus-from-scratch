import type { Block } from '../../types'

export const averageRateOfChange: Block = {
  id: 'average-rate-of-change',
  title: 'Average rate of change between two points on a curve',
  prerequisites: ['functions-and-fx-notation', 'gradient-rise-over-run'],
  steps: [
    {
      id: 'ar-1',
      title: "A curve's steepness changes",
      uses: [],
      body: 'Unlike a straight line, a curve does not have one single gradient – its steepness changes from point to point.',
    },
    {
      id: 'ar-2',
      title: 'The secant line',
      uses: [],
      body: 'A secant line joins two points on a curve. Its gradient gives the average rate of change of the curve between those two points.',
    },
    {
      id: 'ar-3',
      title: 'Using the gradient formula',
      uses: ['functions-and-fx-notation'],
      body: 'The average rate of change between $x = a$ and $x = b$ on $f(x)$ is the gradient between the points $(a, f(a))$ and $(b, f(b))$:\n\n$$\\text{average rate of change} = \\frac{f(b) - f(a)}{b - a}$$',
    },
    {
      id: 'ar-4',
      title: 'Seeing it worked through',
      uses: [],
      body: 'Here is the secant line and average rate of change worked through on a graph, using points that get closer together.',
      video: {
        url: 'https://www.youtube.com/watch?v=0z_MDIWMBwU',
        title: 'Secant lines & average rate of change | Khan Academy',
      },
    },
    {
      id: 'ar-5',
      title: 'A worked example',
      uses: [],
      body: 'For $f(x) = x^2$, the average rate of change between $x=1$ and $x=3$ is:\n\n$$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = \\frac{8}{2} = 4$$',
    },
    {
      id: 'ar-6',
      title: 'As the two points move closer',
      uses: [],
      body: 'If you pick two points closer and closer together on the curve, the secant line gets closer to just touching the curve at one point – this idea leads to something very important later.',
    },
  ],
  exercises: [
    {
      id: 'ar-ex1',
      prompt: 'For $f(x) = x^2$, find the average rate of change between $x=0$ and $x=4$.',
      answer: '4',
      workedSolution: ['$$\\frac{f(4) - f(0)}{4 - 0} = \\frac{16 - 0}{4} = 4$$'],
    },
    {
      id: 'ar-ex2',
      prompt: 'For $f(x) = 2x + 1$, find the average rate of change between $x=1$ and $x=5$.',
      answer: '2',
      workedSolution: ['$$\\frac{f(5) - f(1)}{5 - 1} = \\frac{11 - 3}{4} = \\frac{8}{4} = 2$$'],
    },
    {
      id: 'ar-ex3',
      prompt: 'For $f(x) = x^2$, find the average rate of change between $x=2$ and $x=5$.',
      answer: '7',
      workedSolution: ['$$\\frac{f(5) - f(2)}{5 - 2} = \\frac{25 - 4}{3} = \\frac{21}{3} = 7$$'],
    },
  ],
}
