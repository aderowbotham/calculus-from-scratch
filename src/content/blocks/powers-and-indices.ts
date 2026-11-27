import type { Block } from '../../types'

export const powersAndIndices: Block = {
  id: 'powers-and-indices',
  title: 'Powers and indices',
  prerequisites: ['fractions', 'negative-numbers'],
  steps: [
    {
      id: 'pi-1',
      title: 'What a power means',
      uses: [],
      body: 'A power like $3^2$ means 3 multiplied by itself 2 times. The small number is called the index (or exponent), and tells you how many times to multiply:\n\n$$3^2 = 3 \\times 3 = 9$$',
    },
    {
      id: 'pi-2',
      title: 'A power of 1',
      uses: [],
      body: 'A number to the power of 1 is just itself:\n\n$$5^1 = 5$$',
    },
    {
      id: 'pi-3',
      title: 'A power of 0',
      uses: [],
      body: 'Any non-zero number to the power of 0 equals 1. This keeps the pattern of powers consistent: each time the power goes down by 1, you divide by the base ($5^3 = 125$, $5^2 = 25$, $5^1 = 5$):\n\n$$5^0 = 1$$',
    },
    {
      id: 'pi-4',
      title: 'Multiplying powers with the same base',
      uses: [],
      body: 'When multiplying powers with the same base, add the indices:\n\n$$2^3 \\times 2^2 = 2^{3+2} = 2^5$$',
    },
    {
      id: 'pi-5',
      title: 'Dividing powers with the same base',
      uses: [],
      body: 'When dividing powers with the same base, subtract the indices:\n\n$$\\frac{2^5}{2^2} = 2^{5-2} = 2^3$$',
    },
    {
      id: 'pi-6',
      title: 'Negative powers',
      uses: ['negative-numbers'],
      body: 'A negative power means "1 over" the positive power:\n\n$$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$$',
    },
    {
      id: 'pi-7',
      title: 'Why negative powers work this way',
      uses: ['negative-numbers'],
      body: 'This follows the same pattern as dividing powers: $\\frac{2^0}{2^3} = 2^{0-3} = 2^{-3}$. But $\\frac{2^0}{2^3} = \\frac{1}{2^3}$ too, since $2^0 = 1$. So $2^{-3}$ must equal $\\frac{1}{2^3}$.',
    },
    {
      id: 'pi-8',
      title: 'Powers of a fraction',
      uses: ['fractions'],
      body: 'A fraction raised to a power raises both the top and the bottom to that power:\n\n$$\\left(\\frac{2}{3}\\right)^2 = \\frac{2^2}{3^2} = \\frac{4}{9}$$',
    },
  ],
  exercises: [
    {
      id: 'pi-ex1',
      prompt: 'Work out $4^3$.',
      answer: '64',
      workedSolution: ['$4^3$ means 4 multiplied by itself 3 times:', '$$4^3 = 4 \\times 4 \\times 4 = 64$$'],
    },
    {
      id: 'pi-ex2',
      prompt: 'Work out $2^3 \\times 2^2$.',
      answer: '32',
      workedSolution: ['Add the indices:', '$$2^3 \\times 2^2 = 2^{3+2} = 2^5$$', '$$2^5 = 32$$'],
    },
    {
      id: 'pi-ex3',
      prompt: 'Work out $5^{-2}$.',
      answer: '1/25',
      workedSolution: [
        'A negative power means 1 over the positive power:',
        '$$5^{-2} = \\frac{1}{5^2}$$',
        '$$5^{-2} = \\frac{1}{25}$$',
      ],
    },
  ],
}
