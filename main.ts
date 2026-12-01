// Standup Alibi Sprint — entry for
// https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101
// Writes one original one-line excuse for missing the morning standup
// to /output/entry.txt (gate: UTF-8, 1-180 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I missed standup \u2014 my toddler set my Slack status to 'in a meeting with dinosaurs' and I was too scared to correct him.";

// Gate check (mirrors the sealed scorer): UTF-8 text, 1-180 chars,
// not only whitespace, exactly one line.
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`entry is ${EXCUSE.length} chars, outside the 1-180 gate`);
}
if (!EXCUSE.trim()) throw new Error("entry is only whitespace");
if (EXCUSE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} chars to /output/entry.txt`);
