import type { Block } from '../../types'

export const fractions: Block = {
  id: 'fractions',
  title: 'Fractions',
  prerequisites: ['negative-numbers'],
  steps: [
    {
      id: 'fr-1',
      title: 'What a fraction means',
      uses: [],
      body: 'A fraction like $\\frac{3}{4}$ means 3 parts out of 4 equal parts. The top number is the numerator, the bottom number is the denominator.',
    },
    {
      id: 'fr-2',
      title: 'Equivalent fractions',
      uses: [],
      body: 'Multiplying (or dividing) the top and bottom of a fraction by the same number does not change its value:\n\n$$\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$$',
    },
    {
      id: 'fr-3',
      title: 'Adding fractions with the same denominator',
      uses: [],
      body: 'If the denominators match, add the numerators and keep the denominator:\n\n$$\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$$',
    },
    {
      id: 'fr-4',
      title: 'Adding fractions with different denominators',
      uses: [],
      body: 'If the denominators differ, rewrite both fractions with a common denominator first:\n\n$$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$$',
    },
    {
      id: 'fr-5',
      title: 'Multiplying fractions',
      uses: [],
      body: 'To multiply fractions, multiply the numerators together and the denominators together:\n\n$$\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$$',
    },
    {
      id: 'fr-6',
      title: 'Dividing by a fraction',
      uses: [],
      body: 'To divide by a fraction, flip the second fraction upside down (swap its numerator and denominator), then multiply:\n\n$$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$$',
    },
    {
      id: 'fr-7',
      title: 'Why flipping and multiplying works',
      uses: [],
      body: 'Dividing by a number is the same as multiplying by its reciprocal (1 divided by that number). The reciprocal of $\\frac{4}{5}$ is $\\frac{5}{4}$, so dividing by $\\frac{4}{5}$ is the same as multiplying by $\\frac{5}{4}$.',
    },
  ],
  exercises: [
    {
      id: 'fr-ex1',
      prompt: 'Work out $\\frac{1}{4} + \\frac{1}{2}$.',
      answer: '3/4',
      workedSolution: [
        'Rewrite with a common denominator:',
        '$$\\frac{1}{4} + \\frac{1}{2} = \\frac{1}{4} + \\frac{2}{4}$$',
        '$$\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$$',
      ],
    },
    {
      id: 'fr-ex2',
      prompt: 'Work out $\\frac{2}{5} \\times \\frac{3}{4}$.',
      answer: '3/10',
      workedSolution: [
        'Multiply numerators and denominators:',
        '$$\\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20}$$',
        'Simplify by dividing top and bottom by 2:',
        '$$\\frac{6}{20} = \\frac{3}{10}$$',
      ],
    },
    {
      id: 'fr-ex3',
      prompt: 'Work out $\\frac{3}{4} \\div \\frac{1}{2}$.',
      answer: '3/2',
      workedSolution: [
        'Flip the second fraction and multiply:',
        '$$\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1}$$',
        '$$\\frac{3}{4} \\times \\frac{2}{1} = \\frac{6}{4} = \\frac{3}{2}$$',
      ],
    },
  ],
}
