import type { Block } from '../../types'

export const integrationBySubstitution: Block = {
  id: 'integration-by-substitution',
  title: 'Integration by substitution',
  prerequisites: ['chain-rule', 'integrating-powers'],
  steps: [
    {
      id: 'ibs-1',
      title: 'The chain rule in reverse',
      uses: ['chain-rule'],
      body: 'Integration by substitution reverses the chain rule. It is useful when the integrand looks like the result of a chain-rule derivative: an inner function multiplied by its own derivative.',
    },
    {
      id: 'ibs-2',
      title: 'Choosing $u$',
      uses: [],
      body: 'For $\\int 2x(x^2+1)^3\\,dx$, notice $2x$ is the derivative of $x^2+1$. Let $u = x^2+1$, so $\\frac{du}{dx}=2x$.',
    },
    {
      id: 'ibs-3',
      title: 'Rewriting in terms of $u$',
      uses: [],
      body: 'Treating $du = 2x\\,dx$, the integral becomes entirely in terms of $u$:\n\n$$\\int u^3\\,du$$',
    },
    {
      id: 'ibs-4',
      title: 'Integrating and substituting back',
      uses: [],
      body: 'Integrate using the power rule, then put $x^2+1$ back in for $u$:\n\n$$\\int u^3\\,du = \\frac{u^4}{4}+C = \\frac{(x^2+1)^4}{4}+C$$',
    },
    {
      id: 'ibs-5',
      title: 'Checking by the chain rule',
      uses: [],
      body: 'Differentiating $\\frac{(x^2+1)^4}{4}+C$ using the chain rule gives back $2x(x^2+1)^3$, confirming the answer.',
    },
  ],
  exercises: [
    {
      id: 'ibs-ex1',
      prompt: 'For $\\int 3x^2(x^3+1)^4\\,dx$, what substitution $u$ should you use?',
      answer: 'x^3 + 1',
      workedSolution: ['$3x^2$ is the derivative of $x^3+1$, so let:', '$$u = x^3+1$$'],
    },
    {
      id: 'ibs-ex2',
      prompt: 'Using $u=x^3+1$, find $\\int 3x^2(x^3+1)^4\\,dx$ (include the $+C$).',
      answer: '\\frac{(x^3+1)^5}{5} + C',
      workedSolution: ['$$\\int u^4\\,du = \\frac{u^5}{5}+C = \\frac{(x^3+1)^5}{5}+C$$'],
    },
    {
      id: 'ibs-ex3',
      prompt: 'Find $\\int \\cos(x)\\sin(x)^3\\,dx$ using $u = \\sin x$ (include the $+C$).',
      answer: '\\frac{\\sin(x)^4}{4} + C',
      workedSolution: [
        'Let $u=\\sin x$, so $du=\\cos x\\,dx$:',
        '$$\\int u^3\\,du = \\frac{u^4}{4}+C = \\frac{\\sin(x)^4}{4}+C$$',
      ],
    },
  ],
}
