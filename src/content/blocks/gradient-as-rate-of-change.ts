import type { Block } from '../../types'

export const gradientAsRateOfChange: Block = {
  id: 'gradient-as-rate-of-change',
  title: 'Gradient as rate of change',
  prerequisites: ['gradient-rise-over-run'],
  steps: [
    {
      id: 'rc-1',
      title: 'Gradient means rate of change',
      uses: [],
      body: 'When the axes of a graph represent real quantities, the gradient tells you the rate at which one changes compared to the other.',
    },
    {
      id: 'rc-2',
      title: 'Speed from a distance-time graph',
      uses: [],
      body: 'On a distance-time graph, the gradient gives speed: how fast the distance changes as time passes.',
      video: {
        url: 'https://www.youtube.com/watch?v=W6Ar0ls6tVA',
        title: 'Speed and velocity | Middle school physics | Khan Academy',
      },
    },
    {
      id: 'rc-3',
      title: 'Working out speed',
      uses: [],
      body: 'If a car travels 100 metres in 5 seconds, the gradient of its distance-time graph is:\n\n$$\\text{speed} = \\frac{100 \\text{ m}}{5 \\text{ s}} = 20 \\text{ m/s}$$',
    },
    {
      id: 'rc-4',
      title: 'Units matter',
      uses: [],
      body: "The gradient's units come from the units on each axis. Distance in metres over time in seconds gives metres per second ($\\text{m/s}$).",
    },
    {
      id: 'rc-5',
      title: 'Other rates of change',
      uses: [],
      body: 'The same idea applies anywhere one quantity changes with another: cost per item, litres per minute, and so on – all are gradients of a graph.',
    },
  ],
  exercises: [
    {
      id: 'rc-ex1',
      prompt: 'A cyclist travels 60 metres in 10 seconds at a steady speed. What is their speed in m/s?',
      answer: '6',
      workedSolution: ['Speed is distance divided by time:', '$$\\text{speed} = \\frac{60}{10} = 6 \\text{ m/s}$$'],
    },
    {
      id: 'rc-ex2',
      prompt: 'A tap fills a tank at a steady rate, adding 15 litres in 3 minutes. What is the rate in litres per minute?',
      answer: '5',
      workedSolution: ['Rate is amount divided by time:', '$$\\text{rate} = \\frac{15}{3} = 5 \\text{ litres per minute}$$'],
    },
    {
      id: 'rc-ex3',
      prompt:
        'On a distance-time graph, a line passes through $(0, 0)$ and $(4, 20)$, with distance in metres and time in seconds. What is the speed in m/s?',
      answer: '5',
      workedSolution: ['Speed is the gradient:', '$$\\text{speed} = \\frac{20 - 0}{4 - 0} = 5 \\text{ m/s}$$'],
    },
  ],
}
