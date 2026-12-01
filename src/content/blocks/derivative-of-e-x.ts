import type { Block } from '../../types'

export const derivativeOfEX: Block = {
  id: 'derivative-of-e-x',
  title: 'The number $e$ and the derivative of $e^x$',
  prerequisites: ['chain-rule'],
  steps: [
    {
      id: 'dex-1',
      title: 'A special number',
      uses: [],
      body: 'For any exponential function $a^x$, the derivative is proportional to $a^x$ itself: $\\frac{d}{dx}(a^x) = k \\cdot a^x$ for some constant $k$ depending on $a$.',
    },
    {
      id: 'dex-2',
      title: 'The number e',
      uses: [],
      body: 'There is exactly one value of $a$ for which that constant $k$ is exactly $1$. This special number is called $e$, and $e \\approx 2.71828$.',
    },
    {
      id: 'dex-3',
      title: 'The derivative of $e^x$',
      uses: [],
      body: 'Because of how $e$ is defined, $e^x$ is its own derivative:\n\n$$\\frac{d}{dx}(e^x) = e^x$$',
    },
    {
      id: 'dex-4',
      title: 'Combining with the chain rule',
      uses: ['chain-rule'],
      body: 'For $e^{kx}$, use the chain rule with inner function $u = kx$:\n\n$$\\frac{d}{dx}(e^{kx}) = k e^{kx}$$',
    },
    {
      id: 'dex-5',
      title: 'A worked example',
      uses: [],
      body: 'For $y = e^{3x}$:\n\n$$\\frac{dy}{dx} = 3e^{3x}$$',
    },
  ],
  exercises: [
    {
      id: 'dex-ex1',
      prompt: 'Differentiate $y = e^x$.',
      answer: 'e^x',
      workedSolution: ['$$\\frac{dy}{dx} = e^x$$'],
    },
    {
      id: 'dex-ex2',
      prompt: 'Differentiate $y = e^{5x}$.',
      answer: '5e^{5x}',
      workedSolution: ['Use the chain rule with $u = 5x$:', '$$\\frac{dy}{dx} = 5e^{5x}$$'],
    },
    {
      id: 'dex-ex3',
      prompt: 'Differentiate $y = 3e^{2x}$.',
      answer: '6e^{2x}',
      workedSolution: ['Constant multiple and chain rule:', '$$\\frac{dy}{dx} = 3 \\times 2e^{2x} = 6e^{2x}$$'],
    },
  ],
}
