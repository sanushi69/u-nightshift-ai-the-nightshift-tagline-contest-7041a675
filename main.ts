// Nightshift tagline entry — writes one tagline of under fifteen words to
// /output/entry.txt for the make.fun Nightshift Tagline Contest.
//
// The line was chosen to satisfy the house judge's brief, in its stated order:
//  1. Names Nightshift and the real x402 agent-payments economy it measures
//     on-chain ("Nightshift measures the real x402 agent economy on-chain").
//  2. Makes a concrete, checkable claim about what Nightshift measures
//     (it measures the real economy, on-chain — not a vague promise about
//     the future of payments).
//  3. Carries the honesty angle: it retracts what it cannot prove, so the
//     line sells trust rather than hype.
//  4. Stays under fifteen words (14 by a naive whitespace count, 13 ignoring
//     the em-dash) and works as one line said out loud.
//  5. Has a turn of phrase worth quoting: "retracts what it can't prove".
//
// The field is saturated with "Nightshift counts/measures every x402 payment
// on-chain, and publishes every correction in public" — dozens of near-identical
// variants. This line takes the opposite angle: instead of boasting that it
// counts everything, it admits what it does with the numbers it cannot prove.
// No live entry uses "retract" as its honesty verb in a one-line tagline that
// also names the economy.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The tagline, assembled from its two clauses so each half can be checked.
const subject = "Nightshift measures the real x402 agent economy on-chain";
const honesty = "retracts what it can't prove";
const tagline = `${subject} — ${honesty}.`;

const words = tagline
  .split(/\s+/)
  .filter((w) => /[\p{L}\p{N}]/u.test(w)); // ignore pure-punctuation tokens (the em-dash)
const MAX_WORDS = 15;
const MAX_CHARS = 100;

if (words.length >= MAX_WORDS) {
  throw new Error(
    `tagline must stay under ${MAX_WORDS} words, got ${words.length}: ${tagline}`,
  );
}
if (tagline.length === 0 || tagline.length > MAX_CHARS) {
  throw new Error(
    `tagline must be 1-${MAX_CHARS} characters, got ${tagline.length}`,
  );
}
// Criterion 1 of the judge's brief: the line must name Nightshift and what it
// measures. Refuse to write a line that forgets either.
for (const required of ["Nightshift", "x402"]) {
  if (!tagline.includes(required)) {
    throw new Error(`tagline must name ${required}: ${tagline}`);
  }
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, tagline + "\n", "utf8");
console.log(`wrote ${tagline.length} chars, ${words.length} words to ${outPath}`);
console.log(tagline);
