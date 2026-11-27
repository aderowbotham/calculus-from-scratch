import type { Block } from '../../types'

export const indefiniteIntegrals: Block = {
  id: 'indefinite-integrals',
  title: 'Indefinite integrals and the + C',
  prerequisites: ['antiderivatives'],
  steps: [
    {
      id: 'ii-1',
      title: 'Writing the general antiderivative',
      uses: [],
      body: 'Since any constant can be added to an antiderivative, the complete answer is written with a "$+C$", representing an unknown constant.',
    },
    {
      id: 'ii-2',
      title: 'Indefinite integral notation',
      uses: [],
      body: 'The indefinite integral of $f(x)$ is written:\n\n$$\\int f(x)\\,dx = F(x) + C$$\n\nwhere $F(x)$ is any one antiderivative of $f(x)$.',
    },
    {
      id: 'ii-3',
      title: 'A worked example',
      uses: [],
      body: '$$\\int 2x\\,dx = x^2 + C$$',
    },
    {
      id: 'ii-4',
      title: 'Why +C matters',
      uses: [],
      body: 'Without more information (like one known point on the curve), $C$ could be any number, so every possible antiderivative must be included.',
    },
    {
      id: 'ii-5',
      title: 'Finding C from a point',
      uses: [],
      body: 'If you know the curve passes through a specific point, you can substitute it in to find the exact value of $C$. For $y = x^2 + C$ passing through $(1, 4)$:\n\n$$4 = 1^2 + C \\Rightarrow C = 3$$',
    },
  ],
  exercises: [
    {
      id: 'ii-ex1',
      prompt: 'Find $\\int 3x^2\\,dx$ (include the $+C$).',
      answer: 'x^3 + C',
      workedSolution: ['$$\\int 3x^2\\,dx = x^3 + C$$'],
    },
    {
      id: 'ii-ex2',
      prompt: 'Find $\\int 5\\,dx$ (include the $+C$).',
      answer: '5x + C',
      workedSolution: ['$$\\int 5\\,dx = 5x + C$$'],
    },
    {
      id: 'ii-ex3',
      prompt: 'The curve $y = x^2 + C$ passes through $(2, 7)$. What is $C$?',
      answer: '3',
      workedSolution: ['$$7 = 2^2 + C \\Rightarrow C = 3$$'],
    },
  ],
}
