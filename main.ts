// Your Job in 2027: The Sharpest Line entry (program/v1, Node standard
// library only). Writes the single line to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader container).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Round 2 line, rebuilt after round 1 scored 358623 (rank 1707 of
// 1927): the AI-replacement premise was the most crowded angle in
// the field — the entries ranked around it were AI supervisors,
// agents filing complaints, and managing the robot that replaced
// you. This version inverts the power instead of repeating it: the
// robots run everything except the one test built to keep them out,
// so the last human job is vouching for machines. One concrete gag,
// no meetings, no apology — the sharpest cut is the checkbox.
const LINE =
  "In 2027 my job is clicking 'I am not a robot' for robots who keep failing the test.";

// Gate guard: the sealed scorer takes 1-140 UTF-8 characters, not
// blank, and the brief is a single sharp line — reject a newline
// or a second sentence so the entry stays one clean cut.
if (LINE.trim().length === 0 || [...LINE].length > 140) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}
if (LINE.includes("\n") || (LINE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry line is not exactly one sentence");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
