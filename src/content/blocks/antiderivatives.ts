import type { Block } from '../../types'

export const antiderivatives: Block = {
  id: 'antiderivatives',
  title: 'Antiderivatives',
  prerequisites: ['the-power-rule'],
  steps: [
    {
      id: 'ad-2',
      title: 'Going the other way',
      uses: ['the-power-rule'],
      body: 'You know $\\frac{d}{dx}(x^2) = 2x$. What if you started from $2x$ and wanted to find a function whose derivative is $2x$? Here, $x^2$ works.',
    },
    {
      id: 'ad-1',
      title: 'Running differentiation backwards',
      uses: [],
      body: 'A function whose derivative is $f(x)$ is called an antiderivative of $f(x)$:\n\n$$F\'(x) = f(x)$$',
    },
    {
      id: 'ad-3',
      title: 'Antiderivatives are not unique',
      uses: [],
      body: 'Adding any constant does not change the derivative, since the derivative of a constant is $0$. So $x^2 + 1$, $x^2 - 5$, and $x^2$ are all antiderivatives of $2x$.',
    },
    {
      id: 'ad-4',
      title: 'Reversing the power rule',
      uses: [],
      body: 'To find an antiderivative of $x^n$, raise the power by one and divide by the new power:\n\n$$\\text{antiderivative of } x^n = \\frac{x^{n+1}}{n+1} \\qquad (n \\neq -1)$$',
    },
    {
      id: 'ad-5',
      title: 'Checking by differentiating',
      uses: [],
      body: 'Always check an antiderivative by differentiating it and confirming you get back the original function.',
    },
  ],
  exercises: [
    {
      id: 'ad-ex1',
      prompt: 'Find an antiderivative of $x^3$.',
      answer: 'x^4/4',
      workedSolution: ['Raise the power by one and divide by the new power:', '$$\\frac{x^4}{4}$$'],
    },
    {
      id: 'ad-ex2',
      prompt: 'Find an antiderivative of $4x^3$.',
      answer: 'x^4',
      workedSolution: ['An antiderivative of $x^3$ is $\\frac{x^4}{4}$, so for $4x^3$:', '$$4 \\times \\frac{x^4}{4} = x^4$$'],
    },
    {
      id: 'ad-ex3',
      prompt: 'Differentiate $x^2+5$ to confirm it is an antiderivative of $2x$.',
      answer: '2x',
      workedSolution: ['$$\\frac{d}{dx}(x^2+5) = 2x$$'],
    },
  ],
}
