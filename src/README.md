# MAC Game Hub

Review games for tutors at the University of Idaho **Math Assistance Center (MAC)**: unit games for small-group sessions and staff meetings, and a final exam review Jeopardy.

Built by **Shruti Debnath**, Lead Tutor, Math Assistance Center.

## What's inside

**Meeting Games (for tutors)**, in two folders (Small Group Meetings and Staff Meetings), each organized by unit on the Spring 2027 pacing calendar:

| Game | Best for | What tutors practice |
| --- | --- | --- |
| Error Detective | Small group | Finding the first wrong step in a student's work, then writing the guiding question they'd ask |
| Escape Room | Small group | A chain of 5 locks; each answer opens the next |
| Speed Solve Relay | Staff meeting | Tables race on the same problem with a timer and live scores |

**Final Review (for tutors)**: Jeopardy for the last staff meeting before final exams, in three rounds (MATH 1080, MATH 1143, MATH 1144) with scores carried across rounds.

Status: MATH 1143 Module 2, Module 3 Part 1 and Module 3 Part 2 are ready, as is the MATH 1143 Jeopardy round. Modules 4–6 and the MATH 1080 and MATH 1144 rounds are coming soon.

## Features

- **Content as data.** Each unit is one TypeScript file in `src/content/`. Adding a unit means writing questions, not code.
- **Answers hidden from players.** Escape Room answers are salted and hashed at build time (`scripts/build-keys.mjs`); only hashes ship in the site, and the plain answers stay out of the repo.
- **Projector-first design.** Large type, full-screen mode, and nothing that depends on hover.
- **Math typesetting** with KaTeX (`$...$` in any content string).
- **Scores survive a refresh.** Scoreboards and progress are saved in the browser's localStorage.
- **Works anywhere.** Hash-based routing and relative paths, so the build runs on Vercel, GitHub Pages or from a folder.

## Tech stack

React 19 · TypeScript · Vite · KaTeX · plain CSS. No backend.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # sanity-checks the content files
npm run build      # rebuilds answer hashes, type-checks and builds to dist/
```

## Project structure

```
src/
  App.tsx              pages and routes (#/meetings/m2/jeopardy, #/finals/1143)
  types.ts             content types (Unit, ErrorCase, RelayProblem, EscapeRoom, JeopardyBoard, Course)
  games/               the four game engines
  components/          Rich (HTML + KaTeX), Scoreboard, Timer, GameShell
  lib/                 answer hashing, hash router, saved state
  content/             one file per unit, plus final review boards
answers/               Escape Room answers (git-ignored; not bundled)
scripts/               build-keys.mjs (hashes + leader key), check-content.mjs
```

## Adding a unit

1. Copy `src/content/m3p2.ts` to a new file (for example `m4p1.ts`) and write its questions.
2. Add the Escape Room answers to `answers/escape-answers.json`, then run `npm run keys`.
3. Import the unit in `src/content/index.ts` and replace its `soon(...)` line.
4. Run `npm run check` and `npm run build`.

## Deploying on Vercel

1. Push this folder to a GitHub repository. The answers folder and `LEADER_KEY.md` are git-ignored on purpose.
2. On vercel.com, choose **Add New → Project**, import the repository and keep the Vite defaults.
3. Every push to `main` redeploys the site. Run `npm run keys` locally and commit `src/content/escapeHashes.json` whenever answers change.
