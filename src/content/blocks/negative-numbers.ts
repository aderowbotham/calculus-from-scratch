import type { Block } from '../../types'

export const negativeNumbers: Block = {
  id: 'negative-numbers',
  title: 'Negative numbers',
  prerequisites: ['order-of-operations'],
  steps: [
    {
      id: 'nn-1',
      title: 'What a negative number is',
      uses: [],
      body: 'A negative number is less than zero. On a number line, negative numbers sit to the left of zero: $\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots$',
    },
    {
      id: 'nn-2',
      title: 'Adding a negative number',
      uses: [],
      body: 'Adding a negative number is the same as subtracting its positive version:\n\n$$5 + (-3) = 5 - 3 = 2$$',
    },
    {
      id: 'nn-3',
      title: 'Subtracting a negative number',
      uses: [],
      body: 'Subtracting a negative number is the same as adding its positive version: two minus signs next to each other become a plus.\n\n$$5 - (-3) = 5 + 3 = 8$$',
    },
    {
      id: 'nn-4',
      title: 'Multiplying two negatives',
      uses: [],
      body: 'Multiplying two negative numbers gives a positive answer:\n\n$$(-2) \\times (-3) = 6$$',
    },
    {
      id: 'nn-5',
      title: 'Multiplying a positive and a negative',
      uses: [],
      body: 'Multiplying one positive number and one negative number gives a negative answer:\n\n$$(-2) \\times 3 = -6$$',
    },
    {
      id: 'nn-6',
      title: 'Dividing two negatives',
      uses: [],
      body: 'Division follows the same rule as multiplication: dividing two negative numbers gives a positive answer:\n\n$$(-12) \\div (-4) = 3$$',
    },
    {
      id: 'nn-7',
      title: 'Dividing a positive and a negative',
      uses: [],
      body: 'Dividing one positive number and one negative number gives a negative answer:\n\n$$(-12) \\div 4 = -3$$',
    },
  ],
  exercises: [
    {
      id: 'nn-ex1',
      prompt: 'Work out $8 - (-5)$.',
      answer: '13',
      workedSolution: ['Subtracting a negative is the same as adding:', '$$8 - (-5) = 8 + 5 = 13$$'],
    },
    {
      id: 'nn-ex2',
      prompt: 'Work out $(-4) \\times (-6)$.',
      answer: '24',
      workedSolution: ['Two negatives multiplied give a positive:', '$$(-4) \\times (-6) = 24$$'],
    },
    {
      id: 'nn-ex3',
      prompt: 'Work out $(-18) \\div 3$.',
      answer: '-6',
      workedSolution: ['Different signs give a negative answer:', '$$(-18) \\div 3 = -6$$'],
    },
  ],
}
