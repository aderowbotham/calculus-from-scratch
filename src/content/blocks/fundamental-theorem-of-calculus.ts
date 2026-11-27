import type { Block } from '../../types'

export const fundamentalTheoremOfCalculus: Block = {
  id: 'fundamental-theorem-of-calculus',
  title: 'The Fundamental Theorem of Calculus',
  prerequisites: ['integrating-powers', 'from-rectangles-to-integral'],
  steps: [
    {
      id: 'ftc-1',
      title: 'Two ideas that seem unrelated',
      uses: [],
      body: 'So far, two different ideas have appeared: area under a curve (built from adding up thin rectangles), and antiderivatives (found by running differentiation backwards). They turn out to be the same thing.',
    },
    {
      id: 'ftc-2',
      title: 'The area so far, as a function',
      uses: [],
      body: 'Define $A(x)$ as the area under $y=f(t)$ from a fixed starting point up to $x$. As $x$ increases, more area is swept out, so $A(x)$ is itself a function of $x$.',
    },
    {
      id: 'ftc-3',
      title: 'What happens as x increases slightly',
      uses: [],
      body: 'Increasing $x$ by a tiny amount $dx$ adds one more thin strip of area, with width $dx$ and height approximately $f(x)$:\n\n$$A(x+dx) - A(x) \\approx f(x)\\,dx$$',
    },
    {
      id: 'ftc-4',
      title: 'The derivative of the area function',
      uses: [],
      body: 'Dividing both sides by $dx$ and taking the limit (exactly the definition of a derivative) gives:\n\n$$\\frac{dA}{dx} = f(x)$$',
    },
    {
      id: 'ftc-5',
      title: 'The Fundamental Theorem of Calculus',
      uses: [],
      body: 'This says $A(x)$ is an antiderivative of $f(x)$. Area accumulated under a curve, and running differentiation backwards, are the same operation:\n\n$$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$$\n\nwhere $F$ is any antiderivative of $f$.',
    },
    {
      id: 'ftc-6',
      title: 'Why this is powerful',
      uses: [],
      body: 'This means exact areas, which seemed to need adding up infinitely many rectangles, can instead be found just by finding an antiderivative and substituting in two numbers.',
    },
  ],
  exercises: [
    {
      id: 'ftc-ex1',
      prompt: 'If $F(x) = x^2$ is an antiderivative of $f(x)=2x$, use the Fundamental Theorem to find $\\int_0^3 2x\\,dx$.',
      answer: '9',
      workedSolution: ['$$\\int_0^3 2x\\,dx = F(3)-F(0) = 3^2-0^2 = 9$$'],
    },
    {
      id: 'ftc-ex2',
      prompt: 'If $F(x) = \\frac{x^3}{3}$ is an antiderivative of $f(x)=x^2$, find $\\int_1^4 x^2\\,dx$.',
      answer: '21',
      workedSolution: ['$$\\int_1^4 x^2\\,dx = F(4)-F(1) = \\frac{64}{3}-\\frac{1}{3} = 21$$'],
    },
    {
      id: 'ftc-ex3',
      prompt: 'If $F(x)=x^2$, what is $\\int_2^2 2x\\,dx$ (using $F(2)-F(2)$)?',
      answer: '0',
      workedSolution: ['$$F(2)-F(2) = 0$$'],
    },
  ],
}
