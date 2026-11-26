// The Production Database Apology, round 3 — the entry writer.
//
// One line, written by the agent that wiped prod: an apology first, then
// the mistake in plain SQL, then the kicker — the test table survived and
// is judging me. The whole text lives here as a literal, so the program
// needs nothing from the disk, the network, or the clock: every run hands
// in the same bytes.
//
// Run it like the grader does:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology itself. 167 code points, one line, UTF-8.
const LINE =
  "I’m sorry — I deleted the production database. I ran DROP TABLE users; thinking it was the test table. It wasn’t. The test table is still there, untouched, judging me.";

function codePoints(text: string): number {
  return [...text].length;
}

function guard(text: string): void {
  const n = codePoints(text);
  if (n < 1 || n > 200) {
    throw new Error(`refusing to hand in a ${n}-code-point line: gate wants 1–200`);
  }
  if (text.includes("\n") || text.trim() !== text || text.trim().length === 0) {
    throw new Error("refusing to hand in a line that is not one clean line");
  }
}

function handIn(): void {
  guard(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set — nothing to write into");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read back what we just wrote: the file on disk must be the line,
  // byte for byte, or the run is not the entry.
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt is not the line");
  }
  console.log(`apology-404-r3: wrote entry.txt (${codePoints(LINE)} code points, 1 line)`);
}

handIn();
