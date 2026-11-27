import type { Block } from '../../types'

export const integrationApplications: Block = {
  id: 'integration-applications',
  title: 'Applications: distance from speed, and other accumulations',
  prerequisites: ['evaluating-definite-integrals'],
  steps: [
    {
      id: 'ia-1',
      title: 'Integrating a rate gives a total',
      uses: [],
      body: 'Just as differentiating distance gives speed, integrating speed gives distance back. More generally, integrating any rate of change gives the total amount accumulated.',
    },
    {
      id: 'ia-2',
      title: 'A worked example',
      uses: [],
      body: 'If a car travels at speed $v = 3t^2$ (metres per second, time in seconds), the distance travelled between $t=0$ and $t=2$ is:\n\n$$\\int_0^2 3t^2\\,dt = \\big[t^3\\big]_0^2 = 8$$',
    },
    {
      id: 'ia-3',
      title: 'Other accumulations',
      uses: [],
      body: 'The same idea applies anywhere a rate is known and a total is wanted: integrating a flow rate gives total volume, integrating a rate of production gives total output.',
    },
    {
      id: 'ia-4',
      title: 'Looking back at the whole picture',
      uses: [],
      body: 'Across this milestone, the derivative measured rate of change, and the integral reversed it to measure total accumulation, the two being tied together by the Fundamental Theorem of Calculus.',
    },
  ],
  exercises: [
    {
      id: 'ia-ex1',
      prompt: 'A tap flows at a rate of $r=4t$ litres per minute. How many litres flow in from $t=0$ to $t=3$?',
      answer: '18',
      workedSolution: ['$$\\int_0^3 4t\\,dt = \\big[2t^2\\big]_0^3 = 18$$'],
    },
    {
      id: 'ia-ex2',
      prompt: "A car's speed is $v=10$ m/s (constant). How far does it travel from $t=0$ to $t=5$?",
      answer: '50',
      workedSolution: ['$$\\int_0^5 10\\,dt = \\big[10t\\big]_0^5 = 50$$'],
    },
    {
      id: 'ia-ex3',
      prompt: "A car's speed is $v=2t+1$ m/s. How far does it travel from $t=0$ to $t=4$?",
      answer: '20',
      workedSolution: ['$$\\int_0^4(2t+1)\\,dt = \\big[t^2+t\\big]_0^4 = 20$$'],
    },
  ],
}
