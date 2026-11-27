import type { Block } from '../../types'

export const areaBetweenCurves: Block = {
  id: 'area-between-curves',
  title: 'Area between two curves',
  prerequisites: ['evaluating-definite-integrals'],
  steps: [
    {
      id: 'abc-1',
      title: 'Two curves enclosing a region',
      uses: [],
      body: 'When one curve lies above another between two points, the area trapped between them can be found with a single integral.',
    },
    {
      id: 'abc-2',
      title: 'Subtracting the functions',
      uses: [],
      body: 'If $f(x)$ is the upper curve and $g(x)$ is the lower curve, the height of the gap at each point is $f(x) - g(x)$.',
    },
    {
      id: 'abc-3',
      title: 'The area between two curves',
      uses: [],
      body: '$$\\text{Area} = \\int_{a}^{b} \\big(f(x) - g(x)\\big)\\,dx$$',
    },
    {
      id: 'abc-4',
      title: 'A worked example',
      uses: [],
      body: 'For $f(x) = x+2$ and $g(x) = x^2$ between $x=0$ and $x=1$ (where $f$ is above $g$):\n\n$$\\int_0^1 \\big((x+2) - x^2\\big)\\,dx = \\left[\\frac{x^2}{2}+2x-\\frac{x^3}{3}\\right]_0^1$$',
    },
    {
      id: 'abc-5',
      title: 'Finishing the calculation',
      uses: [],
      body: '$$= \\left(\\frac12+2-\\frac13\\right) - 0 = \\frac{13}{6}$$',
    },
  ],
  exercises: [
    {
      id: 'abc-ex1',
      prompt:
        'For $f(x)=5$ and $g(x)=x$ between $x=0$ and $x=2$, write the integrand for the area between them by giving $f(x)-g(x)$.',
      answer: '5 - x',
      workedSolution: ['$$f(x)-g(x) = 5-x$$'],
    },
    {
      id: 'abc-ex2',
      prompt: 'Work out $\\int_0^2 (5-x)\\,dx$.',
      answer: '8',
      workedSolution: ['$$\\left[5x-\\frac{x^2}{2}\\right]_0^2 = (10-2)-0 = 8$$'],
    },
    {
      id: 'abc-ex3',
      prompt: 'For $f(x)=4$ and $g(x)=x^2$ between $x=-2$ and $x=2$, work out $\\int_{-2}^{2}(4-x^2)\\,dx$.',
      answer: '32/3',
      workedSolution: [
        '$$F(x) = 4x-\\frac{x^3}{3}$$',
        '$$F(2)-F(-2) = \\frac{16}{3}-\\left(-\\frac{16}{3}\\right) = \\frac{32}{3}$$',
      ],
    },
  ],
}
