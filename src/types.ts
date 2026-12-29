/**
 * Content types for MAC Game Hub.
 *
 * "Rich" text is HTML that may also contain inline math between $...$,
 * which is rendered with KaTeX (for example "Find $f(x+2)$").
 */
export type Rich = string

/** Error Detective: a student's worked solution with one wrong step. */
export interface ErrorCase {
  title: string
  prompt: Rich
  /** The student's work, one step per line. */
  steps: Rich[]
  /** Index (0-based) of the first wrong step. */
  errorStep: number
  /** What went wrong and why. */
  why: Rich
  /** The corrected work or answer. */
  fix: Rich
  /** A guiding question a tutor could ask instead of giving the answer. */
  ask: Rich
}

/** Speed Solve Relay: one problem the tables race to solve. */
export interface RelayProblem {
  q: Rich
  a: Rich
}

/** Escape Room: answers are not stored here, only their hashes (see scripts/build-keys.mjs). */
export interface Lock {
  q: Rich
  hint?: Rich
  /** Shown under the input, e.g. "Enter a number". */
  format?: string
}

export interface EscapeRoom {
  story: Rich
  locks: Lock[]
  escaped: Rich
}

export type Clue = [question: Rich, answer: Rich]

export interface JeopardyCategory {
  name: string
  clues: Clue[]
}

export interface JeopardyBoard {
  id: string
  title: string
  sub?: string
  cats: JeopardyCategory[]
  /** [category index, clue index] of the Daily Double. */
  dd?: [number, number]
  final?: { cat: string; q: Rich; a: Rich }
  /** Point value of the first row; each row adds this much. */
  step?: number
}

/** One group-session unit, such as "Module 3, Part 1". */
export interface Unit {
  id: string
  course: string
  title: string
  subtitle: string
  sections: string
  /** Week of the small-group session on the pacing calendar. */
  week: number
  ready: boolean
  errorCases?: ErrorCase[]
  relay?: RelayProblem[]
  escape?: EscapeRoom
}

/** One round of the Final Review Jeopardy, one per course. */
export interface Course {
  id: string
  name: string
  ready: boolean
  note?: string
  /** Missing until the course's questions are written. */
  board?: JeopardyBoard
}
