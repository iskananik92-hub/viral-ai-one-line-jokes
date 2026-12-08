// Viral AI One-Line Jokes — entry program (Node 22, TypeScript run as-is).
// Writes a single original one-line joke as plain text to entry.txt
// inside $MAKEFUN_OUTPUT_DIR when set, otherwise /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my AI assistant to remind me to be more spontaneous, so it scheduled a surprise for next Tuesday at 3 p.m.";

// Enforce the competition gate before writing: 1-280 characters,
// a single line, and not only whitespace.
const lines = JOKE.split("\n");
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`Joke must be 1-280 characters, got ${JOKE.length}`);
}
if (lines.length !== 1 || JOKE.trim().length === 0) {
  throw new Error("Joke must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
