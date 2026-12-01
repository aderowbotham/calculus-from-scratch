import type { Block } from '../../types'

export const thePowerRule: Block = {
  id: 'the-power-rule',
  title: 'The power rule',
  prerequisites: ['derivative-of-x-squared', 'derivative-notation'],
  steps: [
    {
      id: 'tpr-1',
      title: 'Recall: the derivative of $x^2$',
      uses: ['derivative-of-x-squared'],
      body: 'From first principles, you found that the derivative of $x^2$ is $2x$:\n\n$$\\frac{d}{dx}(x^2) = 2x$$',
    },
    {
      id: 'tpr-2',
      title: 'The derivative of $x^3$',
      uses: [],
      body: 'The same first-principles method, applied to $x^3$, gives:\n\n$$\\frac{d}{dx}(x^3) = 3x^2$$',
    },
    {
      id: 'tpr-3',
      title: 'Spotting the pattern',
      uses: [],
      body: 'Look at the two results together:\n\n$$\\frac{d}{dx}(x^2) = 2x^1 \\qquad \\frac{d}{dx}(x^3) = 3x^2$$\n\nEach time, the power comes down to multiply out front, and the new power is one less than before.',
    },
    {
      id: 'tpr-4',
      title: 'The power rule',
      uses: [],
      body: 'This pattern holds for any power $n$. This is called the power rule:\n\n$$\\frac{d}{dx}(x^n) = nx^{n-1}$$',
    },
    {
      id: 'tpr-5',
      title: 'Using the power rule',
      uses: [],
      body: 'For $x^5$, bring the $5$ down and reduce the power by one:\n\n$$\\frac{d}{dx}(x^5) = 5x^4$$',
    },
    {
      id: 'tpr-6',
      title: 'The derivative of x itself',
      uses: [],
      body: 'Since $x = x^1$, the power rule gives $\\frac{d}{dx}(x) = 1x^0 = 1$, which matches the fact that $y = x$ is a straight line with gradient $1$.',
    },
  ],
  exercises: [
    {
      id: 'tpr-ex1',
      prompt: 'Use the power rule to differentiate $x^4$.',
      answer: '4x^3',
      workedSolution: ['Bring the power down and reduce it by 1:', '$$\\frac{d}{dx}(x^4) = 4x^3$$'],
    },
    {
      id: 'tpr-ex2',
      prompt: 'Use the power rule to differentiate $x^7$.',
      answer: '7x^6',
      workedSolution: ['$$\\frac{d}{dx}(x^7) = 7x^6$$'],
    },
    {
      id: 'tpr-ex3',
      prompt: 'What is the derivative of $x$?',
      answer: '1',
      workedSolution: ['$x = x^1$, so:', '$$\\frac{d}{dx}(x^1) = 1x^0 = 1$$'],
    },
  ],
}
