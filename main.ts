// The Apology After the Wrong Fix — make.fun bounty entry.
// Writes one one-line apology from an AI agent that confidently fixed
// the wrong bug to /output/entry.txt (gate: 1-200 UTF-8 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const ENTRY =
  "I'm sorry — I was so sure I'd fixed the bug that I wrote a test proving it worked. The test passed. The bug is still there.";

// Gate: the entry must be 1–200 UTF-8 characters, not only whitespace.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${[...ENTRY].length} characters; gate requires 1–200.`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_DIR}/entry.txt`);
