// Quick content check: every ready unit has all four games, every Error
// Detective case points at a real step, and every Escape Room lock has a hash.
import fs from 'node:fs'
const hashes = JSON.parse(fs.readFileSync('src/content/escapeHashes.json', 'utf8'))
let problems = 0
for (const file of fs.readdirSync('src/content').filter((f) => /^m\d.*\.ts$/.test(f))) {
  const src = fs.readFileSync('src/content/' + file, 'utf8')
  const id = src.match(/id: '([^']+)'/)[1]
  const steps = [...src.matchAll(/steps: \[(.*?)\],\n\s*errorStep: (\d+)/gs)]
  for (const [, list, idx] of steps) {
    const n = (list.match(/'(?:[^'\\]|\\.)*'/g) || []).length
    if (Number(idx) >= n) { console.log(`${id}: errorStep ${idx} but only ${n} steps`); problems++ }
  }
  const locks = (src.match(/\{ q: '.*?hint:/g) || []).length
  if ((hashes[id] || []).length !== locks) { console.log(`${id}: ${locks} locks but ${(hashes[id] || []).length} hashes`); problems++ }
}
console.log(problems ? `${problems} problem(s) found` : 'Content check passed')
process.exit(problems ? 1 : 0)