import type { Block } from '../../types'

export const expandingBrackets: Block = {
  id: 'expanding-brackets',
  title: 'Expanding brackets',
  prerequisites: [],
  steps: [
    {
      id: 'eb-1',
      uses: ['order-of-operations'],
      body: 'Expanding brackets means multiplying everything inside the bracket by whatever is outside it. For example, $3(x + 2)$ means 3 times $x$, plus 3 times $2$.',
    },
    {
      id: 'eb-2',
      uses: ['order-of-operations'],
      body: 'This works because multiplication spreads out over addition: $3 \\times (x + 2) = 3 \\times x + 3 \\times 2$. You can check this with numbers: if $x = 4$, both sides give $18$.',
    },
    {
      id: 'eb-3',
      uses: [],
      body: 'So $3(x + 2) = 3x + 6$. Three terms become two: the bracket is gone, and each part has been multiplied out.',
    },
    {
      id: 'eb-4',
      uses: [],
      body: 'Now try two brackets multiplied together: $(x + 2)(x + 3)$. Every term in the first bracket must multiply every term in the second bracket.',
    },
    {
      id: 'eb-5',
      uses: [],
      body: '$(x + 2)(x + 3) = x \\times x + x \\times 3 + 2 \\times x + 2 \\times 3$',
    },
    {
      id: 'eb-6',
      uses: [],
      body: 'Two of those terms are both $x$ terms ($x \\times 3$ and $2 \\times x$), so they combine: $(x + 2)(x + 3) = x^2 + 5x + 6$.',
    },
    {
      id: 'eb-7',
      uses: ['powers-and-indices'],
      body: 'A bracket can also be squared, like $(a + h)^2$. Squaring means multiplying something by itself, so $(a + h)^2 = (a + h)(a + h)$.',
    },
    {
      id: 'eb-8',
      uses: [],
      body: 'Multiply it out the same way as before: $(a + h)(a + h) = a^2 + ah + ah + h^2$.',
    },
    {
      id: 'eb-9',
      uses: [],
      body: 'The two $ah$ terms combine, so $(a + h)^2 = a^2 + 2ah + h^2$. This pattern is worth remembering – it comes up again later.',
    },
  ],
  exercises: [
    { id: 'eb-ex1', prompt: 'Expand $3(x + 4)$.', answer: '3x + 12' },
    { id: 'eb-ex2', prompt: 'Expand $(x + 1)(x + 5)$.', answer: 'x^2 + 6x + 5' },
    { id: 'eb-ex3', prompt: 'Expand $(a + h)^2$.', answer: 'a^2 + 2ah + h^2' },
  ],
}
