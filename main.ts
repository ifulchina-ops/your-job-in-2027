// Your Job in 2027: The Sharpest Line entry (program/v1, Node standard
// library only). Writes the single line to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader container).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sharpest 2027 job description in one line: the job is training
// the AI that will do the job — and then apologizing to it for every
// meeting it has to sit through. Self-replacement is the premise, the
// apology is the twist: even the replacement inherits the meetings.
// "Teaching" keeps the human employed one beat longer, which is the
// joke's ache: the trainer trains away the training job too.
const LINE =
  "In 2027 my job is teaching AI to do my job — then apologizing to it for all the meetings.";

// Gate guard: the sealed scorer takes 1-140 UTF-8 characters, not blank.
if (LINE.trim().length === 0 || [...LINE].length > 140) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
