import type { Block } from '../../types'

export const integrationByParts: Block = {
  id: 'integration-by-parts',
  title: 'Integration by parts',
  prerequisites: ['product-rule', 'integrating-e-sin-cos'],
  steps: [
    {
      id: 'ibp-1',
      title: 'The product rule in reverse',
      uses: ['product-rule'],
      body: 'Integration by parts reverses the product rule. It is useful for integrating a product of two different kinds of function, like $x$ and $e^x$ together.',
    },
    {
      id: 'ibp-2',
      title: 'The formula',
      uses: [],
      body: '$$\\int u\\,dv = uv - \\int v\\,du$$',
    },
    {
      id: 'ibp-3',
      title: 'Choosing $u$ and $dv$',
      uses: [],
      body: 'For $\\int x e^x\\,dx$, let $u = x$ (which gets simpler when differentiated) and $dv = e^x\\,dx$ (which is easy to integrate).',
    },
    {
      id: 'ibp-4',
      title: 'Finding $du$ and $v$',
      uses: [],
      body: '$$du = dx \\qquad v = e^x$$',
    },
    {
      id: 'ibp-5',
      title: 'Applying the formula',
      uses: [],
      body: '$$\\int x e^x\\,dx = x e^x - \\int e^x\\,dx = xe^x - e^x + C$$',
    },
    {
      id: 'ibp-6',
      title: 'Checking by the product rule',
      uses: [],
      body: 'Differentiating $xe^x - e^x + C$ using the product rule on $xe^x$ gives $e^x + xe^x - e^x = xe^x$, confirming the answer.',
    },
  ],
  exercises: [
    {
      id: 'ibp-ex1',
      prompt: 'For $\\int x\\cos(x)\\,dx$, using $u=x$ and $dv=\\cos(x)\\,dx$, what is $v$?',
      answer: '\\sin(x)',
      workedSolution: ['$$v = \\int \\cos x\\,dx = \\sin x$$'],
    },
    {
      id: 'ibp-ex2',
      prompt: 'Using $u=x$, $v=\\sin x$, $du=dx$, find $\\int x\\cos(x)\\,dx$ (include the $+C$).',
      answer: 'x\\sin(x) + \\cos(x) + C',
      workedSolution: ['$$\\int x\\cos x\\,dx = x\\sin x - \\int \\sin x\\,dx = x\\sin x + \\cos x + C$$'],
    },
    {
      id: 'ibp-ex3',
      prompt: 'Find $\\int 2x e^x\\,dx$ using $u=2x$ and $dv=e^x dx$ (include the $+C$).',
      answer: '2xe^x - 2e^x + C',
      workedSolution: ['$$\\int 2xe^x\\,dx = 2xe^x - \\int 2e^x\\,dx = 2xe^x-2e^x+C$$'],
    },
  ],
}
