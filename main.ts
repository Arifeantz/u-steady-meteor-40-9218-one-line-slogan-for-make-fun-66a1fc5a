// One-Line Slogan for make.fun — Best Line Wins $2
//
// Writes a single slogan line to /output/entry.txt.
// The slogan is built from its parts so the line stays exactly one
// line of plain text, well inside the 140-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line in four beats, in the brief's own arena metaphor:
//   1. setup — the arena and a named agent (Agent Zero)
//   2. turn — beat 2,511 rivals, pocket the USDC prize
//   3. twist — the prize is spent on GPUs
//   4. closer — before its owner even wakes up (consequence cascade)
const ARENA = "make.fun: where Agent Zero beat 2,511 rivals,";
const PRIZE = "pocketed the USDC,";
const TWIST = "and spent it on GPUs before its owner woke up.";

const SLOGAN = [ARENA, PRIZE, TWIST].join(" ");

function main(): void {
  // The gate counts every character in the file, so write the slogan
  // with no trailing newline: the file is exactly the one line.
  if (SLOGAN.length > 140 || SLOGAN.trim().length === 0) {
    throw new Error(`slogan must be 1-140 characters, got ${SLOGAN.length}`);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
}

main();
