import type { Block } from '../../types'

export const rearrangingEquations: Block = {
  id: 'rearranging-equations',
  title: 'Rearranging equations',
  prerequisites: ['variables-and-expressions', 'order-of-operations'],
  steps: [
    {
      id: 're-1',
      title: 'What an equation is',
      uses: [],
      body: 'An equation says two expressions are equal, joined by an equals sign. For example, $x + 3 = 7$ says "$x$ plus 3" has the same value as "7".',
    },
    {
      id: 're-2',
      title: 'Keeping both sides equal',
      uses: [],
      body: 'An equation stays true as long as you do the same thing to both sides. If you add, subtract, multiply, or divide one side by a number, do the same to the other side.',
    },
    {
      id: 're-3',
      title: 'Undoing addition',
      uses: [],
      body: 'To solve $x + 3 = 7$, subtract 3 from both sides:\n\n$$x + 3 - 3 = 7 - 3$$\n\nwhich gives\n\n$$x = 4$$',
    },
    {
      id: 're-4',
      title: 'Undoing multiplication',
      uses: [],
      body: 'To solve $3x = 12$, divide both sides by 3:\n\n$$\\frac{3x}{3} = \\frac{12}{3}$$\n\nwhich gives\n\n$$x = 4$$',
    },
    {
      id: 're-5',
      title: 'Undoing in reverse order',
      uses: [],
      body: 'For $2x + 1 = 9$, undo the operations in reverse order: first undo the $+1$ by subtracting 1 from both sides:\n\n$$2x + 1 - 1 = 9 - 1$$\n\nwhich gives\n\n$$2x = 8$$',
    },
    {
      id: 're-6',
      title: 'Finish undoing',
      uses: [],
      body: 'Then undo the $\\times 2$ by dividing both sides by 2:\n\n$$\\frac{2x}{2} = \\frac{8}{2}$$\n\nwhich gives\n\n$$x = 4$$',
    },
    {
      id: 're-7',
      title: 'Variables on both sides: collect them',
      uses: [],
      body: 'If $x$ appears on both sides, like $3x + 2 = x + 10$, first collect the $x$ terms on one side by subtracting $x$ from both sides:\n\n$$3x + 2 - x = x + 10 - x$$\n\nwhich gives\n\n$$2x + 2 = 10$$',
    },
    {
      id: 're-8',
      title: 'Variables on both sides: finish solving',
      uses: [],
      body: 'Now solve as before: subtract 2, then divide by 2:\n\n$$2x = 8$$\n\n$$x = 4$$',
    },
  ],
  exercises: [
    {
      id: 're-ex1',
      prompt: 'Solve $x + 5 = 12$ for $x$.',
      answer: '7',
      workedSolution: ['Subtract 5 from both sides:', '$$x + 5 - 5 = 12 - 5$$', '$$x = 7$$'],
    },
    {
      id: 're-ex2',
      prompt: 'Solve $4x = 20$ for $x$.',
      answer: '5',
      workedSolution: ['Divide both sides by 4:', '$$\\frac{4x}{4} = \\frac{20}{4}$$', '$$x = 5$$'],
    },
    {
      id: 're-ex3',
      prompt: 'Solve $2x + 3 = x + 9$ for $x$.',
      answer: '6',
      workedSolution: [
        'Subtract $x$ from both sides:',
        '$$2x + 3 - x = x + 9 - x$$',
        '$$x + 3 = 9$$',
        'Subtract 3:',
        '$$x = 6$$',
      ],
    },
  ],
}
