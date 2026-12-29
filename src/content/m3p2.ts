import type { Unit } from '../types'

const tables =
  '<table class="tbl"><tr><td>$x$</td><td>1</td><td>2</td><td>3</td></tr><tr><td>$f(x)$</td><td>3</td><td>5</td><td>1</td></tr><tr><td>$g(x)$</td><td>2</td><td>3</td><td>1</td></tr></table>'

/** MATH 1143 Module 3, Part 2: function composition and inverse functions (3.4–3.6). */
export const m3p2: Unit = {
  id: 'm3p2',
  course: 'MATH 1143',
  title: 'Module 3, Part 2',
  subtitle: 'Composition and inverses',
  sections: '3.4–3.6',
  week: 3,
  ready: true,

  errorCases: [
    {
      title: 'Composing in the wrong order',
      prompt: 'Let $f(x) = x + 3$ and $g(x) = 2x$. Find $f(g(4))$.',
      steps: ['Start with $f(4) = 7$.', 'Then $g(7) = 14$.', 'So $f(g(4)) = 14$.'],
      errorStep: 0,
      why: 'The inside function acts first. The student found $g(f(4))$ instead.',
      fix: '$g(4) = 8$, then $f(8) = 11$, so $f(g(4)) = 11$.',
      ask: 'Which function gets the 4 first, the inside one or the outside one?',
    },
    {
      title: 'Composition as multiplication',
      prompt: 'Let $f(x) = x^2$ and $g(x) = x + 1$. Find $f(g(x))$.',
      steps: ['$f(g(x)) = f(x) \\cdot g(x)$', '$= x^2(x + 1)$', '$= x^3 + x^2$'],
      errorStep: 0,
      why: 'Composition feeds one function\'s output into the other. It is not multiplication.',
      fix: '$f(g(x)) = (x + 1)^2 = x^2 + 2x + 1$',
      ask: 'What does f do to whatever you put into it? What are you putting in?',
    },
    {
      title: 'The inverse as a reciprocal',
      prompt: 'Find the inverse of $f(x) = 3x + 2$.',
      steps: ['$f^{-1}$ means $f$ to the power $-1$.', '$f^{-1}(x) = \\dfrac{1}{3x + 2}$'],
      errorStep: 0,
      why: 'The $-1$ in $f^{-1}$ means "undo $f$", not a reciprocal. $\\dfrac{1}{f(x)}$ is a different function.',
      fix: '$f$ multiplies by 3, then adds 2. Undo in reverse: subtract 2, then divide by 3. $f^{-1}(x) = \\dfrac{x - 2}{3}$',
      ask: 'f takes 4 to 14. Where should the inverse take 14?',
    },
    {
      title: 'Undoing in the wrong order',
      prompt: 'Find $f^{-1}(x)$ for $f(x) = 2x - 6$.',
      steps: ['$f$ multiplies by 2, then subtracts 6.', 'Undo: divide by 2, then add 6.', '$f^{-1}(x) = \\dfrac{x}{2} + 6$'],
      errorStep: 1,
      why: 'The last thing $f$ does must be undone first, like taking off shoes before socks.',
      fix: 'Add 6, then divide by 2: $f^{-1}(x) = \\dfrac{x + 6}{2}$. Check: $f(5) = 4$ and $f^{-1}(4) = 5$.',
      ask: 'Which operation did f do last? Which one should you undo first?',
    },
    {
      title: 'Composing from tables',
      prompt: 'Use the table to find $g(f(1))$.' + tables,
      steps: ['$f(1) = 3$ and $g(1) = 2$', '$g(f(1)) = g(1) \\cdot f(1)$', '$= 2 \\cdot 3 = 6$'],
      errorStep: 1,
      why: 'The output of $f$ becomes the input of $g$. The student multiplied two values from the table.',
      fix: '$f(1) = 3$, then $g(3) = 1$, so $g(f(1)) = 1$.',
      ask: 'What is f(1)? Now find that number in the x row and read g.',
    },
    {
      title: 'Interpreting an inverse',
      prompt: '$D(t)$ is the distance in miles a train has traveled after $t$ hours. Interpret $D^{-1}(120) = 2$.',
      steps: ['The input is 120 and the output is 2.', 'After 120 hours the train has gone 2 miles.'],
      errorStep: 1,
      why: 'The inverse swaps the quantities: $D^{-1}$ takes a distance as input and gives a time.',
      fix: 'The train has traveled 120 miles after 2 hours.',
      ask: 'For the inverse, which quantity goes in and which comes out?',
    },
  ],

  relay: [
    { q: 'Let $f(x) = x + 3$ and $g(x) = 2x$. Find $f(g(4))$.', a: '11' },
    { q: 'Let $f(x) = x + 3$ and $g(x) = 2x$. Find $g(f(4))$.', a: '14' },
    { q: 'Let $f(x) = x^2$ and $g(x) = x + 1$. Find $f(g(x))$.', a: '$x^2 + 2x + 1$' },
    { q: 'Let $f(x) = x^2$ and $g(x) = x + 1$. Find $g(f(x))$.', a: '$x^2 + 1$' },
    { q: 'Find $f^{-1}(x)$ for $f(x) = 3x + 2$.', a: '$\\dfrac{x - 2}{3}$' },
    { q: '$f(x) = 2x - 6$. Find $f^{-1}(4)$.', a: '5' },
    { q: 'Find $f^{-1}(x)$ for $f(x) = (x - 1)^3$.', a: '$\\sqrt[3]{x} + 1$' },
    { q: 'Use the table to find $g(f(3))$.' + tables, a: '$f(3) = 1$, so $g(1) = 2$' },
    { q: 'If $f(5) = 12$, what is $f^{-1}(12)$?', a: '5' },
    { q: 'Write $h(x) = \\sqrt{x + 4}$ as $f(g(x))$.', a: '$g(x) = x + 4$ and $f(x) = \\sqrt{x}$' },
  ],

  escape: {
    story: '<p>Someone locked the MAC sign-in tablet with <b>5 codes</b>. Each code is a composition or inverse answer. Unlock it before students arrive!</p>',
    locks: [
      { q: 'Let $f(x) = x + 3$ and $g(x) = 2x$. Find $f(g(4))$.', hint: 'Work from the inside out: find $g(4)$ first.' },
      { q: '$f(x) = 2x - 6$. Find $f^{-1}(4)$.', hint: 'Which input makes $f$ output 4?' },
      { q: 'Use the table to find $g(f(1))$.' + tables, hint: 'Find $f(1)$, then look up $g$ of that number.' },
      { q: 'Let $f(x) = x^2$ and $g(x) = x + 1$. Find $f(g(2))$.', hint: '$g(2) = 3$.' },
      { q: '$f(x) = 3x + 2$. Find $f^{-1}(20)$.', hint: 'Undo in reverse: subtract 2, then divide by 3.' },
    ],
    escaped: '<p>The tablet unlocks. Composition and inverses: done.</p>',
  },
}
