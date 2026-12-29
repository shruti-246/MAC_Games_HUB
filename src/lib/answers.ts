/**
 * Answer checking for the Escape Room without shipping the answers.
 *
 * Answers are normalized, salted and hashed (32-bit FNV-1a) at build time by
 * scripts/build-keys.mjs, and only the hashes are bundled into the site.
 * A player's guess goes through the same steps and is compared hash to hash.
 * This keeps answers out of "view source" for students; it is not meant to be
 * cryptographically strong.
 *
 * Keep this file in step with scripts/build-keys.mjs.
 */
const SALT = 'machub|'

export function normalize(raw: string): string {
  let s = raw
    .trim()
    .toLowerCase()
    .replace(/[\u2212\u2013\u2014]/g, '-') // unicode minus and dashes
    .replace(/,/g, '')
    .replace(/\s+/g, '')
  // Plain numbers compare by value, so "24", "24.0" and "+24" all match.
  if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) s = String(Number(s))
  return s
}

export function fnv1a(text: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h.toString(16).padStart(8, '0')
}

export const hashAnswer = (raw: string) => fnv1a(SALT + normalize(raw))