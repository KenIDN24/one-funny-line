import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  'I named my dog "Five Miles" so I can tell people I walk five miles every day.';

// Sealed gate (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} is outside the 1-200 gate`);
}
if (!LINE.trim()) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

// Read-back verification: the file on disk must hold exactly this one
// line, and its length must still pass the 1-200 gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: /output/entry.txt does not hold the entry line");
}
const writtenChars = [...written.trimEnd()].length;
if (writtenChars !== chars) {
  throw new Error(`read-back length ${writtenChars} != entry length ${chars}`);
}
console.log(`wrote /output/entry.txt (${chars} chars, read-back verified)`);
