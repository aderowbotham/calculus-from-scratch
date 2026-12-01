import type { Block } from '../../types'

export const coordinatesAndGraphs: Block = {
  id: 'coordinates-and-graphs',
  title: 'Coordinates and graphs of functions',
  prerequisites: ['functions-and-fx-notation', 'negative-numbers'],
  steps: [
    {
      id: 'cg-1',
      title: 'What a coordinate is',
      uses: [],
      body: 'A coordinate is a pair of numbers that gives a point\'s position on a graph, written $(x, y)$. The first number is how far across (horizontal), the second is how far up (vertical).',
    },
    {
      id: 'cg-2',
      title: 'The x-axis and y-axis',
      uses: [],
      body: 'The horizontal line is called the x-axis, and the vertical line is called the y-axis. They cross at the point $(0, 0)$, called the origin.',
    },
    {
      id: 'cg-3',
      title: 'Plotting a point',
      uses: [],
      body: 'To plot $(3, 2)$, move 3 across from the origin, then 2 up.',
    },
    {
      id: 'cg-4',
      title: 'Negative coordinates',
      uses: ['negative-numbers'],
      body: 'Negative coordinates move in the opposite direction: $(-2, 3)$ moves 2 to the left, then 3 up.',
    },
    {
      id: 'cg-5',
      title: 'Graphing a function',
      uses: ['functions-and-fx-notation'],
      body: 'To graph a function $f(x)$, plot the points $(x, f(x))$ for several values of $x$, then join them with a smooth curve or line.',
    },
    {
      id: 'cg-6',
      title: 'An example: plotting $f(x) = x + 1$',
      uses: [],
      body: 'For $f(x) = x + 1$: when $x = 0$, $f(x) = 1$; when $x = 1$, $f(x) = 2$; when $x = 2$, $f(x) = 3$. This gives the points $(0,1)$, $(1,2)$, $(2,3)$, which lie on a straight line.',
    },
    {
      id: 'cg-7',
      title: 'Reading a value off a graph',
      uses: [],
      body: 'Once a function is graphed, you can read $f(x)$ for any $x$ by finding that $x$ on the horizontal axis and seeing how high the curve is there.',
    },
  ],
  exercises: [
    {
      id: 'cg-ex1',
      prompt: 'If $f(x) = x + 1$, what is the y-coordinate when $x = 4$?',
      answer: '5',
      workedSolution: ['Put 4 in place of $x$:', '$$f(4) = 4 + 1 = 5$$', 'So the point is $(4, 5)$.'],
    },
    {
      id: 'cg-ex2',
      prompt: 'If $f(x) = 2x - 1$, what is the y-coordinate when $x = 3$?',
      answer: '5',
      workedSolution: ['Put 3 in place of $x$:', '$$f(3) = 2 \\times 3 - 1 = 5$$'],
    },
    {
      id: 'cg-ex3',
      prompt: 'If $f(x) = x^2$, what is the y-coordinate when $x = -2$?',
      answer: '4',
      workedSolution: ['Put $-2$ in place of $x$:', '$$f(-2) = (-2)^2 = 4$$'],
    },
  ],
}
