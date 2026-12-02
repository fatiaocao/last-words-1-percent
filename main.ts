// Entry for make.fun's "Last Words at 1 Percent".
//
// The whole entry is one line, kept below as a constant: a shutdown
// log from a phone dying at 1% battery -- 21:47, brightness 4%, 38
// drafts unsent -- telling the group chat its owner died
// mid-sentence, when the charger was six inches away and drama was
// the deliberate choice, logged at 21:47 with brightness at 4%. This program's only job is to write those
// exact bytes to /output/entry.txt, so every run -- the grader's
// included -- produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "21:47 — battery 1%, brightness 4%, 38 drafts unsent: tell the group chat I died mid-sentence — the charger was 6 inches away and I chose drama.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 200 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} characters, outside 1..200`);
}
