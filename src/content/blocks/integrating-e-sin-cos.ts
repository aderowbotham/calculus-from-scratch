import type { Block } from '../../types'

export const integratingESinCos: Block = {
  id: 'integrating-e-sin-cos',
  title: 'Integrating $e^x$, $\\sin x$ and $\\cos x$',
  prerequisites: ['integrating-powers', 'derivative-of-e-x', 'derivatives-of-sin-cos'],
  steps: [
    {
      id: 'iesc-1',
      title: 'Reversing the derivative of $e^x$',
      uses: ['derivative-of-e-x'],
      body: 'Since $\\frac{d}{dx}(e^x)=e^x$, running this backwards gives:\n\n$$\\int e^x\\,dx = e^x + C$$',
    },
    {
      id: 'iesc-2',
      title: 'Integrating $e^{kx}$',
      uses: [],
      body: 'For $e^{kx}$, reverse the chain rule by dividing by $k$:\n\n$$\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx} + C$$',
    },
    {
      id: 'iesc-3',
      title: 'Reversing the derivative of $\\sin x$',
      uses: ['derivatives-of-sin-cos'],
      body: 'Since $\\frac{d}{dx}(\\cos x) = -\\sin x$, running this backwards gives:\n\n$$\\int \\sin x\\,dx = -\\cos x + C$$',
    },
    {
      id: 'iesc-4',
      title: 'Reversing the derivative of $\\cos x$',
      uses: [],
      body: 'Since $\\frac{d}{dx}(\\sin x)=\\cos x$:\n\n$$\\int \\cos x\\,dx = \\sin x + C$$',
    },
    {
      id: 'iesc-5',
      title: 'A worked example',
      uses: [],
      body: '$$\\int (3e^{2x} + \\sin x)\\,dx = \\frac{3}{2}e^{2x} - \\cos x + C$$',
    },
  ],
  exercises: [
    {
      id: 'iesc-ex1',
      prompt: 'Find $\\int e^{4x}\\,dx$ (include the $+C$).',
      answer: '\\frac{1}{4}e^{4x} + C',
      workedSolution: ['$$\\int e^{4x}\\,dx = \\frac14 e^{4x}+C$$'],
    },
    {
      id: 'iesc-ex2',
      prompt: 'Find $\\int \\cos x\\,dx$ (include the $+C$).',
      answer: '\\sin(x) + C',
      workedSolution: ['$$\\int \\cos x\\,dx = \\sin x + C$$'],
    },
    {
      id: 'iesc-ex3',
      prompt: 'Work out $\\int_0^{\\pi} \\sin x\\,dx$.',
      answer: '2',
      workedSolution: ['$$\\big[-\\cos x\\big]_0^{\\pi} = (-\\cos \\pi)-(-\\cos 0) = 1-(-1) = 2$$'],
    },
  ],
}
