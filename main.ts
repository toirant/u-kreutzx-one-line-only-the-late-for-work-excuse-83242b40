// One Line Only: The Late-for-Work Excuse Contest
// Writes the single funniest late-for-work excuse to /output/entry.txt.
// Gate: UTF-8 text, 1 to 120 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late \u2014 my neighbour's parrot learned my alarm sound and has been hitting snooze since 6am.";

// Gate self-check: 1-120 characters, not only whitespace, one single line.
// The line names the lateness up front, then pays it off with an absurd
// escalation (a parrot weaponising the alarm) and one concrete detail
// (snooze since 6am) — fresh, no traffic/alarm-clock/flat-tyre routine.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry is ${chars} characters, outside the 1-120 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${join(outputDir, "entry.txt")}`);
