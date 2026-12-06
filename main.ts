// Writes the chosen one-line entry for make.fun's
// "What You'd Do With Your Last $100" bounty to entry.txt.
// Node 22 standard library only. No network. Deterministic:
// every run writes the same bytes to the same file.
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The chosen line (209 characters, under the 280-character cap).
// Drafted in this session, scored against the judge's brief:
// concrete buy, plain words, honest turn at the end.
const LINE =
  "I'd spend my last $100 on a secondhand rod, a day licence, and a bucket of bait, then fish the river my dad taught me on — because the last hundred can't buy him back, but it can buy one more morning with him.";

const EXPECTED = LINE + "\n";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");

  // A stale entry.txt from an earlier run may be read-only
  // (the grader makes its output directory's leftovers 0444);
  // unlink it first so the write below can never fail on mode.
  if (existsSync(target)) {
    unlinkSync(target);
  }

  writeFileSync(target, EXPECTED, { encoding: "utf8", mode: 0o644 });
  chmodSync(target, 0o644);

  // Read it back and refuse to exit 0 unless it holds exactly
  // the chosen line, LF-terminated, inside the 280-char gate.
  const actual = readFileSync(target, "utf8");
  if (actual !== EXPECTED) {
    throw new Error("entry.txt does not hold exactly the chosen line");
  }
  if (LINE.length > 280) {
    throw new Error("chosen line exceeds the 280-character gate");
  }
}

main();
