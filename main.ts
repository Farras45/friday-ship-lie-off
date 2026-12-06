// friday-ship-lie-off — The Friday Ship Lie-Off
// Writes one line to /output/entry.txt: the most convincing lie a developer
// tells themselves right before shipping on a Friday.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Ship it — the PM already told the customer it's live, and the demo's at 9 a.m. Monday, so NOT shipping now would be the lie.";

const MAX_CHARS = 140;

const charCount = [...LINE].length;

if (LINE.length === 0 || LINE.trim().length === 0) {
  console.error("error: entry line is empty or whitespace-only");
  process.exit(1);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: entry line must be a single line");
  process.exit(1);
}

if (charCount > MAX_CHARS) {
  console.error(
    `error: entry line is ${charCount} characters, over the ${MAX_CHARS}-character limit`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and confirm it is byte-for-byte the entry line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  console.error("error: written output does not match the entry line");
  process.exit(1);
}

console.log(LINE);
console.log(`characters: ${charCount}`);
