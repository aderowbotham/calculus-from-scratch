import type { Block } from '../../types'

export const orderOfOperations: Block = {
  id: 'order-of-operations',
  title: 'Order of operations',
  prerequisites: ['variables-and-expressions'],
  steps: [
    {
      id: 'oo-1',
      title: 'Why order matters',
      uses: [],
      body: '$2 + 3 \\times 4$ could mean "add then multiply" ($5 \\times 4 = 20$) or "multiply then add" ($2 + 12 = 14$). Mathematicians agree on one order, so everyone gets the same answer.',
    },
    {
      id: 'oo-2',
      title: 'Brackets first',
      uses: [],
      body: 'Work out anything inside brackets first. In $(2 + 3) \\times 4$, the brackets mean you must add $2 + 3$ before multiplying:\n\n$$(2 + 3) \\times 4 = 5 \\times 4 = 20$$',
    },
    {
      id: 'oo-3',
      title: 'Multiply and divide before add and subtract',
      uses: [],
      body: 'Next, do all multiplication and division, working left to right. Only after that do addition and subtraction. So in $2 + 3 \\times 4$, multiply first:\n\n$$2 + 3 \\times 4 = 2 + 12 = 14$$',
    },
    {
      id: 'oo-4',
      title: 'Several operations in one line',
      uses: [],
      body: 'The same order applies with several operations. In $20 - 2 \\times 3 + 4$, multiply first, then add and subtract left to right:\n\n$$20 - 2 \\times 3 + 4 = 20 - 6 + 4 = 18$$',
    },
    {
      id: 'oo-5',
      title: 'A reminder: BIDMAS',
      uses: [],
      body: 'A common way to remember the order is BIDMAS: Brackets, Indices, Division and Multiplication, Addition and Subtraction. You will meet indices (powers) properly soon – for now, remember brackets come first, then multiplication and division, then addition and subtraction.',
    },
  ],
  exercises: [
    {
      id: 'oo-ex1',
      prompt: 'Work out $3 + 2 \\times 5$.',
      answer: '13',
      workedSolution: ['Multiply first:', '$$3 + 2 \\times 5 = 3 + 10 = 13$$'],
    },
    {
      id: 'oo-ex2',
      prompt: 'Work out $(4 + 1) \\times 3$.',
      answer: '15',
      workedSolution: ['Brackets first:', '$$(4 + 1) \\times 3 = 5 \\times 3 = 15$$'],
    },
    {
      id: 'oo-ex3',
      prompt: 'Work out $10 - 2 \\times 3 + 1$.',
      answer: '5',
      workedSolution: [
        'Multiply first:',
        '$$10 - 2 \\times 3 + 1 = 10 - 6 + 1$$',
        'Then add and subtract left to right:',
        '$$10 - 6 + 1 = 5$$',
      ],
    },
  ],
}
