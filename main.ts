// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
//
// Writes a single line of plain text (1-140 characters) to /output/entry.txt:
// a year from today, will gold or Bitcoin be the better store of value, and why?
// The program is fully deterministic: same input, same output, every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: Bitcoin, on fixed supply meeting rate cuts and record deficits,
// against gold whose rally needs fear that fades — and it faces its own risk
// (Bitcoin's 50% drawdowns) head-on instead of hiding it.
const LINE =
  "Bitcoin: fixed supply against rate cuts and record deficits, while gold needs fear that fades \u2014 survive its 50% drawdowns, scarcity wins.";

const OUT_DIR = "/output";

// The gate requires 1 to 140 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_DIR}/entry.txt`);
