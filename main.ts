// Funniest Sign on a Haunted Server Room Door
// Writes the single-line sign to /output/entry.txt (no trailing newline).
// Node 22, stdlib only, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: The ghost in rack 7 has root access and 178 years of uptime. Do not reboot him - he is load-bearing.";

// Gate: the competition accepts UTF-8 text of 1 to 120 characters, not
// only white space. Fail loudly if the line is out of range.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-120`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
// Byte check: the tie-break favours fewer bytes, so the line is pure
// ASCII and its byte count must equal its character count.
const byteCount = Buffer.byteLength(LINE, "utf8");
if (byteCount !== LINE.length) {
  throw new Error(`entry line is ${byteCount} bytes but ${LINE.length} chars (not pure ASCII)`);
}
if (byteCount > 120) {
  throw new Error(`entry line is ${byteCount} bytes, must be at most 120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
