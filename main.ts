// The Office One-Liner Open — u-anhtan7d123-the-office-one-liner-open-0f603e8f
//
// Writes one office joke to <output>/entry.txt (1-280 chars, UTF-8).
// The joke is a fixed, hand-written line: deterministic, so two runs
// produce byte-identical output. No network, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our daily standup is fifteen minutes of nine people explaining why yesterday's standup didn't work, then booking a follow-up to fix it.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly here rather than ship an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
