// late-for-work-excuse — main.ts
// Entry program for make.fun "One Line Only: The Late-for-Work Excuse Contest".
// Writes one single-line excuse to /output/entry.txt (program/v1 harness).
// Node 22 stdlib only. Fully deterministic: identical bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry line: 110 characters, inside the gate of 1-120 characters.
// A smart-lock twist on being late: specific, concrete, and far from the
// traffic / alarm clock / flat tyre clichés the judge brief warns about.
const ENTRY =
  "My smart lock updated overnight and now it only opens for my cat, who has been asleep on the router since 6am.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

function fail(message: string): never {
  console.error(`late-for-work-excuse: ${message}`);
  process.exit(1);
}

function main(): void {
  const text = ENTRY.trim();

  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    fail(
      `entry is ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be a single line");
  }
  if (/\s{2,}/.test(text)) {
    fail("entry contains a run of whitespace");
  }

  // Grader target is /output/entry.txt; OUTPUT_PATH exists only so the
  // program can be verified locally without a sandbox. The file is written
  // with no trailing newline, so its byte count equals the entry's
  // character count and the gate sees exactly the 110 characters above.
  const target = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
