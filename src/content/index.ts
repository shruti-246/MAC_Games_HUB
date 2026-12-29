import type { Course, JeopardyBoard, Unit } from '../types'
import hashes from './escapeHashes.json'
import final1143 from './finals/math1143-jeopardy.json'
import { m2 } from './m2'
import { m3p1 } from './m3p1'
import { m3p2 } from './m3p2'

const soon = (id: string, title: string, subtitle: string, sections: string, week: number): Unit => ({
  id, course: 'MATH 1143', title, subtitle, sections, week, ready: false,
})

/** Small-group units in pacing-calendar order (Spring 2027). */
export const units: Unit[] = [
  m2,
  m3p1,
  m3p2,
  soon('m4p1', 'Module 4, Part 1', 'Exponential functions and growth factors', '4.1–4.3', 4),
  soon('m4p2', 'Module 4, Part 2', 'n-unit growth factors', '4.4', 5),
  soon('m4p3', 'Module 4, Part 3', 'Logarithms and solving equations', '4.8–4.9', 7),
  soon('m5', 'Module 5', 'Concavity, transformations and polynomials', '5.1–5.5', 11),
  soon('m6', 'Module 6', 'Rational functions', '6.1–6.3', 14),
]

export const escapeHashes = hashes as Record<string, string[]>

/** Final Review Jeopardy rounds, in playing order. */
export const courses: Course[] = [
  { id: '1080', name: 'MATH 1080', ready: false, note: 'Coming soon' },
  { id: '1143', name: 'MATH 1143', ready: true, board: final1143 as unknown as JeopardyBoard },
  { id: '1144', name: 'MATH 1144', ready: false, note: 'Coming soon' },
]

export const findUnit = (id?: string) => units.find((u) => u.id === id)
