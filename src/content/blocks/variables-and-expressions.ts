import type { Block } from '../../types'

export const variablesAndExpressions: Block = {
  id: 'variables-and-expressions',
  title: 'Variables and expressions',
  prerequisites: [],
  steps: [
    {
      id: 've-1',
      title: 'What a variable is',
      uses: [],
      body: 'In algebra, a letter can stand in for a number we do not know yet, or a number that can change. These letters are called variables. For example, in $x + 3$, the letter $x$ is a variable.',
    },
    {
      id: 've-2',
      title: 'What an expression is',
      uses: [],
      body: 'An expression is a combination of numbers, variables, and operations like $+$, $-$, $\\times$ and $\\div$, with no equals sign. For example, $2x + 5$ is an expression.',
    },
    {
      id: 've-3',
      title: 'Writing multiplication without a dot',
      uses: [],
      body: 'In algebra, $2 \\times x$ is usually written as $2x$, with no multiplication sign. The number and the letter just sit next to each other. $2x$ means "2 times $x$".',
    },
    {
      id: 've-4',
      title: 'Two letters together',
      uses: [],
      body: 'If two variables sit next to each other, like $xy$, that also means multiplication: $x$ times $y$. This is one reason algebra avoids writing a multiplication sign next to the letter $x$ – it could be confused with the letter itself.',
    },
    {
      id: 've-5',
      title: 'Substituting a value',
      uses: [],
      body: 'To evaluate an expression, substitute a number in place of each variable. For $2x + 5$, if $x = 3$:\n\n$$2x + 5 = 2 \\times 3 + 5 = 11$$',
    },
  ],
  exercises: [
    {
      id: 've-ex1',
      prompt: 'If $x = 4$, what is $2x + 5$?',
      answer: '13',
      workedSolution: ['Put 4 in place of $x$:', '$$2x + 5 = 2 \\times 4 + 5$$', '$$2x + 5 = 8 + 5 = 13$$'],
    },
    {
      id: 've-ex2',
      prompt: 'If $x = 2$ and $y = 5$, what is $xy$?',
      answer: '10',
      workedSolution: ['$xy$ means $x$ times $y$:', '$$xy = 2 \\times 5 = 10$$'],
    },
    {
      id: 've-ex3',
      prompt: 'If $x = 3$, what is $4x - 2$?',
      answer: '10',
      workedSolution: ['Put 3 in place of $x$:', '$$4x - 2 = 4 \\times 3 - 2$$', '$$4x - 2 = 12 - 2 = 10$$'],
    },
  ],
}
