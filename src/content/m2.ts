import type { Unit } from '../types'

/** MATH 1143 Module 2: quantities, covariation, constant and average rate of change (2.1–2.5). */
export const m2: Unit = {
  id: 'm2',
  course: 'MATH 1143',
  title: 'Module 2',
  subtitle: 'Quantities and rates of change',
  sections: '2.1–2.5',
  week: 1,
  ready: true,

  errorCases: [
    {
      title: 'Averaging two speeds',
      prompt: 'A cyclist rides 30 miles at 10 mph, then 30 more miles at 15 mph. What is the average speed for the whole trip?',
      steps: ['The two speeds are 10 mph and 15 mph.', 'Average speed $= \\dfrac{10 + 15}{2}$', '$= 12.5$ mph'],
      errorStep: 1,
      why: 'Average speed is total distance over total time, not the average of the two speeds. The cyclist spends more time at the slower speed, so the slower speed counts more.',
      fix: 'Time: $\\tfrac{30}{10} + \\tfrac{30}{15} = 3 + 2 = 5$ hours. Average speed $= \\tfrac{60}{5} = 12$ mph.',
      ask: 'What constant speed would cover the same 60 miles in the same total time?',
    },
    {
      title: 'Subtracting in opposite orders',
      prompt: 'Find the average rate of change of $f(x) = x^3$ from $x = 1$ to $x = 3$.',
      steps: ['$f(1) = 1$ and $f(3) = 27$', '$\\dfrac{27 - 1}{1 - 3}$', '$= \\dfrac{26}{-2} = -13$'],
      errorStep: 1,
      why: 'The top starts from $x = 3$ but the bottom starts from $x = 1$. Both differences must subtract in the same order.',
      fix: '$\\dfrac{f(3) - f(1)}{3 - 1} = \\dfrac{26}{2} = 13$',
      ask: 'Which point did you start from on top? Can you start from the same one on the bottom?',
    },
    {
      title: 'Reporting the change as the rate',
      prompt: 'A tank holds 50 gallons at $t = 0$ minutes and 30 gallons at $t = 4$ minutes. Find the average rate of change of the volume.',
      steps: ['$\\Delta V = 30 - 50 = -20$ gallons', 'Average rate of change $= -20$ gallons per minute'],
      errorStep: 1,
      why: '$-20$ gallons is the change in volume, not a rate. The change happened over 4 minutes, so it still has to be divided by $\\Delta t$.',
      fix: '$\\dfrac{\\Delta V}{\\Delta t} = \\dfrac{-20}{4} = -5$ gallons per minute',
      ask: 'Is −20 gallons a rate? Over how many minutes did that change happen?',
    },
    {
      title: 'Constant rate means proportional?',
      prompt: 'A 17-inch candle burns at a constant rate, so its length is $r = 17 - 1.8t$ inches after $t$ hours. Is $r$ proportional to $t$?',
      steps: ['$r$ changes by $-1.8$ inches for every 1 hour.', 'The rate of change is constant.', 'So $r$ is proportional to $t$.'],
      errorStep: 2,
      why: 'A constant rate of change makes the relationship linear, but proportional also needs $r = 0$ when $t = 0$ (so $r/t$ is the same for every pair). Here $r = 17$ when $t = 0$.',
      fix: 'Not proportional: $r = 17 - 1.8t$ has a constant term. Check: $t = 1$ gives $15.2$ and $t = 2$ gives $13.4$; doubling $t$ does not double $r$.',
      ask: 'If t doubles, does r double? Try t = 1 and t = 2.',
    },
    {
      title: 'The sign of a change',
      prompt: '$x$ changes from 3 to 7 while $y$ changes from 10 to 4. Find $\\Delta x$, $\\Delta y$ and $\\dfrac{\\Delta y}{\\Delta x}$.',
      steps: ['$\\Delta x = 7 - 3 = 4$', '$\\Delta y = 10 - 4 = 6$', '$\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{6}{4} = 1.5$'],
      errorStep: 1,
      why: 'A change is always final minus initial. $y$ went down, so $\\Delta y$ must be negative.',
      fix: '$\\Delta y = 4 - 10 = -6$, so $\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{-6}{4} = -1.5$',
      ask: 'Did y go up or down? What sign should its change have?',
    },
    {
      title: 'Forgetting the starting value',
      prompt: '$y$ changes at a constant rate of 2.5 per unit of $x$, and $y = 9$ when $x = 2$. Find $y$ when $x = 8$.',
      steps: ['The rate is 2.5 per unit of $x$.', '$y = 2.5 \\cdot 8$', '$y = 20$'],
      errorStep: 1,
      why: '$2.5 \\cdot 8$ treats $y$ as proportional to $x$ (starting from 0). The known point is $(2, 9)$, so only the change in $x$ from 2 gets multiplied by the rate.',
      fix: '$\\Delta x = 8 - 2 = 6$, $\\Delta y = 2.5(6) = 15$, so $y = 9 + 15 = 24$.',
      ask: 'Where do you know the value of y? How much does x change from there?',
    },
  ],

  relay: [
    { q: 'Find the average rate of change of $f(x) = x^2 + 4$ from $x = 2$ to $x = 5$.', a: '$\\dfrac{29 - 8}{3} = 7$' },
    { q: 'A car is $d = 2t^2 - 8t + 8$ feet south of an intersection $t$ seconds after it starts. Find its average speed from $t = 2$ to $t = 5$.', a: '$d(2) = 0$, $d(5) = 18$, so $\\dfrac{18}{3} = 6$ ft/s' },
    { q: 'A town had 42 thousand people in 2010 and 50.5 thousand in 2015. Find the average rate of change.', a: '1.7 thousand people per year' },
    { q: 'A ball\'s height is $h(t) = -16t^2 + 48t + 6$ feet. Find the average rate of change from $t = 1$ to $t = 2$. What does it mean?', a: '$h(1) = h(2) = 38$, so 0 ft/s: the net change is 0 (the ball went up and came back down)' },
    { q: 'Water flows into a tank at a constant 3.2 gallons per minute. How much water flows in over 7.5 minutes?', a: '$3.2 \\times 7.5 = 24$ gallons' },
    { q: 'Maya moves at a constant speed. At $t = 4$ s she is 20 m from the start; at $t = 10$ s she is 80 m. Write a formula for her distance $d$.', a: 'Rate $= 10$ m/s, so $d = 10t - 20$' },
    { q: '$y$ is proportional to $x$, and $y = 12$ when $x = 4$. Find $y$ when $x = 11$.', a: '$y = 3x$, so $y = 33$' },
    { q: 'The average speed from $t = 2$ to $t = 6$ seconds is 6 ft/s, and $d(2) = 0$ feet. Find $d(6)$.', a: '$6 \\times 4 = 24$ feet' },
    { q: 'Find the average rate of change of $g(x) = \\dfrac{1}{x}$ from $x = 1$ to $x = 4$.', a: '$\\dfrac{\\tfrac14 - 1}{3} = -\\dfrac14$' },
    { q: 'A driver averages 45 miles per hour over a 2.5-hour trip. How far did the driver go?', a: '112.5 miles' },
  ],

  escape: {
    story: '<p>The MAC whiteboard markers are locked in a supply box with <b>5 locks</b>. Each lock opens with the answer to a Module 2 problem. Open all five before the session starts!</p>',
    locks: [
      { q: 'Find the average rate of change of $f(x) = x^3$ from $x = 1$ to $x = 3$.' , hint: 'Find $f(1)$ and $f(3)$ first, then subtract in the same order on top and bottom.' },
      { q: 'A tank holds 50 gallons at $t = 0$ and 30 gallons at $t = 4$ minutes. Find the average rate of change in gallons per minute.', hint: 'The tank is draining, so the rate is negative.' },
      { q: '$y$ is proportional to $x$, and $y = 12$ when $x = 4$. Find $y$ when $x = 11$.', hint: 'Find the constant $k$ in $y = kx$.' },
      { q: 'A car is $d = t^2 - 2t$ feet east of an intersection after $t$ seconds. Find its average speed from $t = 6$ to $t = 10$, in ft/s.', hint: '$d(6) = 24$. Now find $d(10)$.' },
      { q: '$y$ changes at a constant rate of 2.5 per unit of $x$, and $y = 9$ when $x = 2$. Find $y$ when $x = 8$.', hint: 'Start at $(2, 9)$. How much does $x$ change?' },
    ],
    escaped: '<p>The box is open and the markers are free. Module 2 is ready to tutor.</p>',
  },
}
