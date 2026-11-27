import type { Block } from '../../types'

export const simplifyingAndCancelling: Block = {
  id: 'simplifying-and-cancelling',
  title: 'Simplifying and cancelling',
  prerequisites: ['variables-and-expressions', 'fractions'],
  steps: [
    {
      id: 'sc-1',
      title: 'Collecting like terms',
      uses: [],
      body: 'Like terms have the same variable (or combination of variables). Combine them by adding or subtracting their coefficients:\n\n$$3x + 2x = 5x$$',
    },
    {
      id: 'sc-2',
      title: "Like terms with different variables don't mix",
      uses: [],
      body: '$3x$ and $2y$ are not like terms, because $x$ and $y$ are different variables. You cannot combine them into a single term – $3x + 2y$ stays as it is.',
    },
    {
      id: 'sc-3',
      title: 'Simplifying an expression with several terms',
      uses: [],
      body: 'Combine like terms wherever they appear:\n\n$$4x + 3 - x + 5 = 3x + 8$$',
    },
    {
      id: 'sc-4',
      title: 'A common factor',
      uses: [],
      body: 'A common factor is a number (or expression) that divides evenly into every term. In $6x + 9$, both 6 and 9 share a common factor of 3.',
    },
    {
      id: 'sc-5',
      title: 'Dividing through by a common factor',
      uses: [],
      body: 'Dividing every term by a common factor simplifies the expression:\n\n$$\\frac{6x + 9}{3} = 2x + 3$$',
    },
    {
      id: 'sc-6',
      title: 'Cancelling in a fraction',
      uses: [],
      body: 'If the top and bottom of a fraction share a common factor, divide both by it:\n\n$$\\frac{6x}{9} = \\frac{2x}{3}$$',
    },
    {
      id: 'sc-7',
      title: 'Cancelling a whole factor',
      uses: ['expanding-brackets'],
      body: 'If the same expression appears as a factor on top and bottom, it cancels completely (as long as that factor is not zero, since dividing by zero is not allowed):\n\n$$\\frac{3(x+2)}{x+2} = 3$$',
    },
  ],
  exercises: [
    {
      id: 'sc-ex1',
      prompt: 'Simplify $5x + 3x - 2$.',
      answer: '8x - 2',
      workedSolution: ['Combine the $x$ terms:', '$$5x + 3x - 2 = 8x - 2$$'],
    },
    {
      id: 'sc-ex2',
      prompt: 'Simplify $\\frac{8x + 12}{4}$ by dividing through by a common factor.',
      answer: '2x + 3',
      workedSolution: ['4 is a common factor of 8x and 12:', '$$\\frac{8x + 12}{4} = 2x + 3$$'],
    },
    {
      id: 'sc-ex3',
      prompt: 'Simplify $\\frac{10x}{15}$.',
      answer: '2x/3',
      workedSolution: ['5 is a common factor of 10 and 15:', '$$\\frac{10x}{15} = \\frac{2x}{3}$$'],
    },
  ],
}
