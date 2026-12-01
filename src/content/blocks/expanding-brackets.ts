import type { Block } from '../../types'

export const expandingBrackets: Block = {
  id: 'expanding-brackets',
  title: 'Expanding brackets',
  prerequisites: ['variables-and-expressions', 'order-of-operations', 'powers-and-indices'],
  steps: [
    {
      id: 'eb-1',
      title: 'What expanding means',
      uses: ['order-of-operations'],
      body: 'Expanding brackets means multiplying everything inside the bracket by whatever is outside it. For example:\n\n$$3(x + 2) = 3 \\times x + 3 \\times 2$$',
    },
    {
      id: 'eb-2',
      title: 'Why it works',
      uses: ['order-of-operations'],
      body: 'This works because multiplication spreads out over addition:\n\n$$3 \\times (x + 2) = 3 \\times x + 3 \\times 2$$\n\nYou can check this with numbers: if $x = 4$, both sides give $18$.',
    },
    {
      id: 'eb-3',
      title: 'A simple example',
      uses: [],
      body: 'So:\n\n$$3(x + 2) = 3x + 6$$\n\nThe bracket is gone, and you are left with two terms added together: $3x$ and $6$.',
    },
    {
      id: 'eb-4',
      title: 'Two brackets together',
      uses: [],
      body: 'Now try two brackets multiplied together: $(x + 2)(x + 3)$. Every term in the first bracket must multiply every term in the second bracket.',
    },
    {
      id: 'eb-5',
      title: 'Multiply every pair',
      uses: [],
      body: '$$(x + 2)(x + 3) = x \\times x + x \\times 3 + 2 \\times x + 2 \\times 3$$',
    },
    {
      id: 'eb-6',
      title: 'Combine like terms',
      uses: [],
      body: 'Two of those terms are both $x$ terms ($x \\times 3$ and $2 \\times x$), so they combine:\n\n$$(x + 2)(x + 3) = x^2 + 5x + 6$$',
    },
    {
      id: 'eb-7',
      title: 'Squaring a bracket',
      uses: ['powers-and-indices'],
      body: 'A bracket can also be squared, like $(a + h)^2$. Squaring means multiplying something by itself:\n\n$$(a + h)^2 = (a + h)(a + h)$$',
    },
    {
      id: 'eb-8',
      title: 'Expand the square',
      uses: [],
      body: 'Multiply it out the same way as before:\n\n$$(a + h)(a + h) = a^2 + ah + ah + h^2$$',
    },
    {
      id: 'eb-9',
      title: 'The $(a + h)^2$ pattern',
      uses: [],
      body: 'The two $ah$ terms combine:\n\n$$(a + h)^2 = a^2 + 2ah + h^2$$\n\nThis pattern is worth remembering – it comes up again later.',
    },
  ],
  exercises: [
    {
      id: 'eb-ex1',
      prompt: 'Expand $3(x + 4)$.',
      answer: '3x + 12',
      workedSolution: [
        'Multiply 3 by each term inside the bracket.',
        '$$3(x + 4) = 3 \\times x + 3 \\times 4$$',
        '$$3(x + 4) = 3x + 12$$',
      ],
    },
    {
      id: 'eb-ex2',
      prompt: 'Expand $(x + 1)(x + 5)$.',
      answer: 'x^2 + 6x + 5',
      workedSolution: [
        'Multiply every term in the first bracket by every term in the second.',
        '$$(x + 1)(x + 5) = x \\times x + x \\times 5 + 1 \\times x + 1 \\times 5$$',
        'Combine the two $x$ terms ($5x$ and $x$):',
        '$$(x + 1)(x + 5) = x^2 + 6x + 5$$',
      ],
    },
    {
      id: 'eb-ex3',
      prompt: 'Expand $(a + h)^2$.',
      answer: 'a^2 + 2ah + h^2',
      workedSolution: [
        'A square means multiplying something by itself.',
        '$$(a + h)^2 = (a + h)(a + h)$$',
        '$$(a + h)(a + h) = a^2 + ah + ah + h^2$$',
        'Combine the two $ah$ terms:',
        '$$(a + h)^2 = a^2 + 2ah + h^2$$',
      ],
    },
  ],
}
