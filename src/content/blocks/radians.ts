import type { Block } from '../../types'

export const radians: Block = {
  id: 'radians',
  title: 'Radians',
  prerequisites: ['natural-log'],
  steps: [
    {
      id: 'rad-1',
      title: "Why degrees don't work for calculus",
      uses: [],
      body: 'The derivative rules for $\\sin x$ and $\\cos x$ (coming next) only take their simple form when angles are measured in radians, not degrees.',
    },
    {
      id: 'rad-2',
      title: 'Defining a radian',
      uses: [],
      body: 'One radian is the angle at the centre of a circle where the arc length equals the radius. A full circle is $2\\pi$ radians.',
    },
    {
      id: 'rad-3',
      title: 'Converting degrees to radians',
      uses: [],
      body: 'Since $360°$ equals $2\\pi$ radians, $180°$ equals $\\pi$ radians. To convert degrees to radians, multiply by $\\frac{\\pi}{180}$.',
    },
    {
      id: 'rad-4',
      title: 'A worked example',
      uses: [],
      body: 'Convert $90°$ to radians:\n\n$$90 \\times \\frac{\\pi}{180} = \\frac{\\pi}{2}$$',
    },
    {
      id: 'rad-5',
      title: 'Key angles to know',
      uses: [],
      body: 'Some angles come up often: $30° = \\frac{\\pi}{6}$, $45° = \\frac{\\pi}{4}$, $60° = \\frac{\\pi}{3}$, $90° = \\frac{\\pi}{2}$, $180° = \\pi$.',
    },
  ],
  exercises: [
    {
      id: 'rad-ex1',
      prompt: 'Convert $60°$ to radians.',
      answer: '\\pi/3',
      workedSolution: ['$$60 \\times \\frac{\\pi}{180} = \\frac{\\pi}{3}$$'],
    },
    {
      id: 'rad-ex2',
      prompt: 'Convert $270°$ to radians.',
      answer: '3\\pi/2',
      workedSolution: ['$$270 \\times \\frac{\\pi}{180} = \\frac{3\\pi}{2}$$'],
    },
    {
      id: 'rad-ex3',
      prompt: 'Convert $\\pi$ radians to degrees.',
      answer: '180',
      workedSolution: ['$$\\pi \\text{ radians} = 180°$$'],
    },
  ],
}
