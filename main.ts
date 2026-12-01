// Release Notes From Real Life — make.fun entry (program/v1).
// Writes exactly one changelog line to /output/entry.txt.
// Deterministic: no network, no randomness, no time/date, no env reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v4.1.0: Fixed socks entering the dryer in pairs and exiting as singles; the missing one was promoted to lint. (WONTFIX)";

// Gate: the entry must be one line, 1-160 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || /\n/.test(LINE) || !/\S/.test(LINE)) {
  throw new Error("entry line fails the 1-160 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
