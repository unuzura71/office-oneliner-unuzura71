// The Office One-Liner Open — make.fun bounty entry.
// Writes one funny one-liner about office life.
// Gate: /output/entry.txt must be UTF-8 text, 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke turns the classic "we're a family" management line into a
// deadpan inheritance claim, then undercuts it at the org chart —
// a voice any coworker recognises, with a twist the setup earns.
const ONE_LINER =
  "Our boss calls the team a family, so I asked HR when I inherit the company. Turns out 'family' stops at the org chart.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...ONE_LINER];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`one-liner is ${chars.length} characters, must be 1-280`);
}
if (ONE_LINER.trim().length === 0 || ONE_LINER.includes("\n") || ONE_LINER.includes("\r")) {
  throw new Error("one-liner must be a single non-blank line");
}
if (ONE_LINER !== ONE_LINER.trim() || !ONE_LINER.endsWith(".")) {
  throw new Error("one-liner must have no leading/trailing space and end with a full stop");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ONE_LINER, "utf8");
// Round-trip check: what the grader reads must be exactly this one line.
const written = readFileSync(outPath, "utf8");
if (written !== ONE_LINER) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars.length} characters to entry.txt`);
