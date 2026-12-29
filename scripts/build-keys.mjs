// Builds the Escape Room answer hashes from answers/escape-answers.json.
// Only the hashes go into the site bundle; the plain answers stay in this repo
// folder and in LEADER_KEY.md for facilitators. Keep the normalize/hash steps
// in step with src/lib/answers.ts.
import fs from 'node:fs'

const SALT = 'machub|'
const normalize = (raw) => {
  let s = String(raw).trim().toLowerCase().replace(/[\u2212\u2013\u2014]/g, '-').replace(/,/g, '').replace(/\s+/g, '')
  if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) s = String(Number(s))
  return s
}
const fnv1a = (text) => {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h.toString(16).padStart(8, '0')
}

if (!fs.existsSync('answers/escape-answers.json')) {
  // On a host like Vercel the private answers folder is not in the repo, so
  // keep the hashes that were committed in src/content/escapeHashes.json.
  console.log('answers/escape-answers.json not found: using the committed hashes.')
  process.exit(0)
}
const answers = JSON.parse(fs.readFileSync('answers/escape-answers.json', 'utf8'))
const hashes = {}
let key = '# Escape Room leader key\n\nFor lead tutors only. Do not post this file where tutors or students can see it.\n'
for (const [unit, list] of Object.entries(answers)) {
  if (unit.startsWith('_')) continue
  hashes[unit] = list.map((a) => fnv1a(SALT + normalize(a)))
  key += `\n## ${unit}\n\n` + list.map((a, i) => `${i + 1}. ${a}`).join('\n') + '\n'
}
fs.writeFileSync('src/content/escapeHashes.json', JSON.stringify(hashes, null, 2) + '\n')
fs.writeFileSync('LEADER_KEY.md', key)
console.log('Escape Room hashes built for:', Object.keys(hashes).join(', '))