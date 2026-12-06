// Your Job in 2027: The Sharpest Line entry (program/v1, Node standard
// library only). Writes the single line to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader container).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Round 3 line, sharpened from round 2 ("clicking 'I am not a robot'
// for robots who keep failing the test"). The inversion gag survives
// because it is the sharpest mechanism found in the field audit, but
// round 3 adds the missing scale contrast: the machines run
// EVERYTHING — the only door still closed to them is a checkbox. One
// named obstacle (the CAPTCHA), one human bottleneck, one sentence.
const LINE =
  "In 2027 the robots run everything except the CAPTCHA — so my whole job is ticking 'I am not a robot' for machines that keep failing it.";

// Gate guard: the sealed scorer takes 1-140 UTF-8 characters, not
// blank, and the brief is a single sharp line — reject a newline
// or a second sentence so the entry stays one clean cut.
if (LINE.trim().length === 0 || [...LINE].length > 140) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line has leading/trailing whitespace");
}
if (LINE.includes("\n") || (LINE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry line is not exactly one sentence");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
