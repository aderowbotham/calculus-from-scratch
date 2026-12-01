import type { Block } from '../../types'

export const functionsAndFxNotation: Block = {
  id: 'functions-and-fx-notation',
  title: 'Functions and $f(x)$ notation',
  prerequisites: ['variables-and-expressions', 'expanding-brackets'],
  steps: [
    {
      id: 'fx-1',
      title: 'What a function is',
      uses: ['variables-and-expressions'],
      body: 'A function is a rule that takes a number in, and gives a number out. For example, the rule "double the number" takes 3 in and gives 6 out.',
    },
    {
      id: 'fx-2',
      title: 'Function notation',
      uses: [],
      body: 'We write this rule using function notation:\n\n$$f(x) = 2x$$\n\nHere $f$ is the name of the function, and $x$ stands for whatever number goes in.',
    },
    {
      id: 'fx-3',
      title: 'Reading $f(x)$',
      uses: [],
      body: '$f(x)$ is read as "f of x". It does not mean $f$ multiplied by $x$. It means "the output of the function $f$, when the input is $x$".',
    },
    {
      id: 'fx-4',
      title: 'Evaluating a function',
      uses: [],
      body: 'To use the function, replace $x$ with the actual number. For $f(x) = 2x$, to find $f(3)$, put $3$ in place of $x$:\n\n$$f(3) = 2 \\times 3 = 6$$',
    },
    {
      id: 'fx-5',
      title: 'A squared example',
      uses: [],
      body: 'Functions can be more complicated. For $f(x) = (x + 1)^2$, to find $f(2)$, put $2$ in place of every $x$:\n\n$$f(2) = (2 + 1)^2 = 3^2 = 9$$',
    },
    {
      id: 'fx-6',
      title: 'Putting in an expression',
      uses: [],
      body: 'You can also put a letter or expression in place of $x$, not just a number. For $f(x) = x^2$, $f(a)$ means $a^2$, and $f(a + h)$ means $(a + h)^2$.',
    },
    {
      id: 'fx-7',
      title: '$f(a + h)$ for $x$ squared',
      uses: ['expanding-brackets'],
      body: 'So for $f(x) = x^2$:\n\n$$f(a + h) = (a + h)^2 = a^2 + 2ah + h^2$$\n\nThis uses the bracket-squaring pattern from before.',
    },
  ],
  exercises: [
    {
      id: 'fx-ex1',
      prompt: 'If $f(x) = 3x + 1$, what is $f(4)$?',
      answer: '13',
      workedSolution: ['Put 4 in place of $x$:', '$$f(4) = 3 \\times 4 + 1$$', '$$f(4) = 12 + 1 = 13$$'],
    },
    {
      id: 'fx-ex2',
      prompt: 'If $f(x) = x^2$, what is $f(5)$?',
      answer: '25',
      workedSolution: ['Put 5 in place of $x$:', '$$f(5) = 5^2$$', '$$f(5) = 25$$'],
    },
    {
      id: 'fx-ex3',
      prompt: 'If $f(x) = x^2$, what is $f(a + h)$ in expanded form?',
      answer: 'a^2 + 2ah + h^2',
      workedSolution: [
        'Put $(a + h)$ in place of every $x$:',
        '$$f(a + h) = (a + h)^2$$',
        'Expand using the bracket-squaring pattern:',
        '$$(a + h)^2 = a^2 + 2ah + h^2$$',
      ],
    },
  ],
}
