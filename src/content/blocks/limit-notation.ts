import type { Block } from '../../types'

export const limitNotation: Block = {
  id: 'limit-notation',
  title: 'Limit notation',
  prerequisites: ['limits-intuitive'],
  steps: [
    {
      id: 'ln-1',
      title: 'Writing a limit',
      uses: [],
      body: 'The notation $\\lim_{x \\to a} f(x)$ means "the value that $f(x)$ approaches as $x$ gets closer and closer to $a$".',
    },
    {
      id: 'ln-2',
      title: 'Reading it aloud',
      uses: [],
      body: '$\\lim_{x \\to 3} (2x)$ is read as "the limit, as $x$ approaches 3, of $2x$".',
    },
    {
      id: 'ln-3',
      title: 'Evaluating a simple limit',
      uses: [],
      body: 'For a straightforward expression like this, you can often just substitute the value $x$ is approaching:\n\n$$\\lim_{x \\to 3} (2x) = 2 \\times 3 = 6$$',
    },
    {
      id: 'ln-4',
      title: 'Limits as h approaches 0',
      uses: [],
      body: 'Later, you will often see $\\lim_{h \\to 0}$ – the limit as $h$ gets closer and closer to 0. This uses exactly the same idea, just with the letter $h$ instead of $x$.',
    },
  ],
  exercises: [
    {
      id: 'ln-ex1',
      prompt: 'Work out $\\lim_{x \\to 4} (3x)$.',
      answer: '12',
      workedSolution: ['Substitute $x = 4$:', '$$\\lim_{x \\to 4} (3x) = 3 \\times 4 = 12$$'],
    },
    {
      id: 'ln-ex2',
      prompt: 'Work out $\\lim_{x \\to 2} (x + 5)$.',
      answer: '7',
      workedSolution: ['Substitute $x = 2$:', '$$\\lim_{x \\to 2} (x + 5) = 2 + 5 = 7$$'],
    },
    {
      id: 'ln-ex3',
      prompt: 'Work out $\\lim_{h \\to 0} (3 + h)$.',
      answer: '3',
      workedSolution: ['Substitute $h = 0$:', '$$\\lim_{h \\to 0} (3 + h) = 3 + 0 = 3$$'],
    },
  ],
}
