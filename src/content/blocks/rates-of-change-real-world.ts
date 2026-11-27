import type { Block } from '../../types'

export const ratesOfChangeRealWorld: Block = {
  id: 'rates-of-change-real-world',
  title: 'Rates of change in the real world',
  prerequisites: ['second-derivative'],
  steps: [
    {
      id: 'rcr-1',
      title: 'The derivative as a rate of change',
      uses: [],
      body: 'Wherever one quantity depends on another, the derivative gives the rate at which it changes.',
    },
    {
      id: 'rcr-2',
      title: 'Distance and speed',
      uses: [],
      body: 'If $s$ is distance travelled at time $t$, then $\\frac{ds}{dt}$ is speed: the rate of change of distance with time.',
    },
    {
      id: 'rcr-3',
      title: 'Speed and acceleration',
      uses: ['second-derivative'],
      body: 'Differentiating speed gives acceleration, $\\frac{d^2s}{dt^2}$: the rate of change of speed with time.',
    },
    {
      id: 'rcr-4',
      title: 'A worked example',
      uses: [],
      body: 'If $s = 5t^2$ (distance in metres, time in seconds):\n\n$$\\frac{ds}{dt} = 10t \\qquad \\frac{d^2s}{dt^2} = 10$$\n\nSo the acceleration is a constant $10\\text{ m/s}^2$.',
    },
    {
      id: 'rcr-5',
      title: 'Other real-world rates',
      uses: [],
      body: 'The same idea applies anywhere: the rate a tank fills, the rate a population grows, the rate a cost changes. Whatever is being measured, the derivative is its rate of change.',
    },
  ],
  exercises: [
    {
      id: 'rcr-ex1',
      prompt: "A ball's height is $h = 20t - 5t^2$ (metres, seconds). What is its speed $\\frac{dh}{dt}$ at $t = 1$?",
      answer: '10',
      workedSolution: ['$$\\frac{dh}{dt} = 20 - 10t$$', 'At $t = 1$:', '$$\\frac{dh}{dt} = 20 - 10 = 10$$'],
    },
    {
      id: 'rcr-ex2',
      prompt: 'For $h = 20t - 5t^2$, what is the acceleration $\\frac{d^2h}{dt^2}$?',
      answer: '-10',
      workedSolution: ['$$\\frac{dh}{dt} = 20 - 10t$$', '$$\\frac{d^2h}{dt^2} = -10$$'],
    },
    {
      id: 'rcr-ex3',
      prompt: "A tank's volume is $V = 3t^2$ (litres, minutes). What is the rate it is filling, $\\frac{dV}{dt}$, at $t = 2$?",
      answer: '12',
      workedSolution: ['$$\\frac{dV}{dt} = 6t$$', 'At $t = 2$:', '$$\\frac{dV}{dt} = 6 \\times 2 = 12$$'],
    },
  ],
}
