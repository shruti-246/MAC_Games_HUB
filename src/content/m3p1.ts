import type { Unit } from '../types'

/** MATH 1143 Module 3, Part 1: the box problem, function notation, definition of a function, domain, range and intercepts (3.1–3.3). */
export const m3p1: Unit = {
  id: 'm3p1',
  course: 'MATH 1143',
  title: 'Module 3, Part 1',
  subtitle: 'Functions, notation, domain and range',
  sections: '3.1–3.3',
  week: 2,
  ready: true,

  errorCases: [
    {
      title: 'Adding instead of substituting',
      prompt: 'Let $f(x) = x^2 - 3x$. Find $f(x + 2)$.',
      steps: ['$f(x + 2)$ means add 2 to $f(x)$.', '$f(x + 2) = x^2 - 3x + 2$'],
      errorStep: 0,
      why: '$f(x + 2)$ means the input is $x + 2$. The student added 2 to the output instead, which is $f(x) + 2$.',
      fix: '$(x + 2)^2 - 3(x + 2) = x^2 + 4x + 4 - 3x - 6 = x^2 + x - 2$',
      ask: 'What goes into f here? Where does that go in the rule?',
    },
    {
      title: 'Swapping input and output',
      prompt: '$C(t)$ is the cost in dollars to rent a kayak for $t$ hours. Interpret $C(3) = 45$.',
      steps: ['The number inside is 3 and the result is 45.', 'So it costs 3 dollars to rent the kayak for 45 hours.'],
      errorStep: 1,
      why: 'The input of $C$ is time in hours and the output is cost in dollars. The student swapped the two quantities.',
      fix: 'Renting the kayak for 3 hours costs 45 dollars.',
      ask: 'What quantity goes inside the parentheses of C? What does C give back?',
    },
    {
      title: 'Repeated outputs',
      prompt: 'Is the relation $\\{(1, 4), (2, 4), (3, 5)\\}$ a function?',
      steps: ['The output 4 appears twice.', 'So the relation is not a function.'],
      errorStep: 1,
      why: 'A function needs each input to have exactly one output. Different inputs may share an output.',
      fix: 'Yes, it is a function: inputs 1, 2 and 3 each have one output.',
      ask: 'Does any single input have two different outputs?',
    },
    {
      title: 'Ignoring the context in the domain',
      prompt: 'Equal squares of side $x$ cm are cut from the corners of a 20 cm by 30 cm sheet, which is folded into an open box with volume $V(x) = x(20 - 2x)(30 - 2x)$. What is the domain in this context?',
      steps: ['$x$ is a length, so $x > 0$.', 'The longer side is 30 cm, so $30 - 2x > 0$.', 'Domain: $0 < x < 15$'],
      errorStep: 1,
      why: 'Both sides must stay positive, and the 20 cm side runs out first: $20 - 2x > 0$ means $x < 10$.',
      fix: 'Domain: $0 < x < 10$',
      ask: 'What happens to the 20 cm side when x = 12?',
    },
    {
      title: 'Mixing up the intercepts',
      prompt: 'Find the horizontal intercept of $f(x) = 2x - 8$.',
      steps: ['Set $x = 0$.', '$f(0) = -8$', 'The horizontal intercept is $(0, -8)$.'],
      errorStep: 0,
      why: 'Setting $x = 0$ gives the vertical intercept. On the horizontal axis the output is 0, so set $f(x) = 0$.',
      fix: '$2x - 8 = 0$, so $x = 4$: the horizontal intercept is $(4, 0)$.',
      ask: 'For a point on the horizontal axis, what is the output value?',
    },
    {
      title: 'Range from the vertex',
      prompt: 'Find the range of $f(x) = (x - 1)^2 + 3$.',
      steps: ['The vertex is at $x = 1$.', 'So the range is $y \\ge 1$.'],
      errorStep: 1,
      why: 'The range is about outputs. The vertex is at $x = 1$, but its output is $f(1) = 3$.',
      fix: '$(x - 1)^2 \\ge 0$, so $f(x) \\ge 3$: the range is $y \\ge 3$, or $[3, \\infty)$.',
      ask: 'What is the smallest value (x − 1)² can be? Then what is the smallest output?',
    },
  ],

  relay: [
    { q: 'Let $f(x) = x^2 - 3x$. Find $f(-2)$.', a: '$4 + 6 = 10$' },
    { q: 'Let $f(x) = x^2 - 3x$. Find $f(a + 1)$.', a: '$a^2 - a - 2$' },
    { q: 'Find the domain of $g(x) = \\sqrt{x - 4}$.', a: '$x \\ge 4$' },
    { q: 'Find the domain of $h(x) = \\dfrac{5}{x + 3}$.', a: 'All real numbers except $x = -3$' },
    { q: 'Find both intercepts of $f(x) = -2x + 10$.', a: 'Horizontal $(5, 0)$, vertical $(0, 10)$' },
    { q: 'Box problem: a 20 cm by 30 cm sheet with $x = 3$ cm squares cut from the corners. Find the volume.', a: '$3 \\cdot 14 \\cdot 24 = 1008$ cm³' },
    { q: 'Find the range of $f(x) = -(x + 2)^2 + 6$.', a: '$y \\le 6$, or $(-\\infty, 6]$' },
    { q: '$f(x) = 2x + b$ and $f(4) = 9$. Find $b$.', a: '$b = 1$' },
    { q: 'Solve $f(x) = 0$ for $f(x) = x^2 - 3x$.', a: '$x = 0$ or $x = 3$' },
    { q: '$C(t) = 12 + 8t$ is the cost in dollars to rent a bike for $t$ hours. Interpret $C(5) = 52$.', a: 'Renting the bike for 5 hours costs 52 dollars.' },
  ],

  escape: {
    story: '<p>The MAC calculator cabinet has <b>5 locks</b>, and the code for each one is a Module 3 answer. Open them all to get the calculators out before the rush.</p>',
    locks: [
      { q: 'Let $f(x) = x^2 - 3x$. Find $f(5)$.', hint: 'Replace every $x$ with 5.' },
      { q: 'A 20 cm by 30 cm sheet has $x = 3$ cm squares cut from each corner and is folded into a box. Find its volume in cm³.', hint: 'The box is $x$ by $(20 - 2x)$ by $(30 - 2x)$.' },
      { q: 'Find the $x$-value of the horizontal intercept of $f(x) = -2x + 10$.', hint: 'Set $f(x) = 0$.' },
      { q: 'The box above has volume $V(x) = x(20 - 2x)(30 - 2x)$. What is the largest whole number of centimeters that $x$ could be?', hint: 'The 20 cm side must stay positive, so $20 - 2x > 0$.' },
      { q: 'What is the smallest output of $f(x) = (x - 1)^2 + 3$?', hint: 'A square is never negative.' },
    ],
    escaped: '<p>The cabinet swings open. You are ready for function notation, domain and range.</p>',
  },
}
