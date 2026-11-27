import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = readFileSync(new URL("./one-line.txt", import.meta.url), "utf8").replace(/\n$/, "");

if (line.includes("\r")) {
  console.error("FAIL: entry must not contain carriage returns");
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("FAIL: entry must be exactly one line");
  process.exit(1);
}
if (line.trim().length === 0) {
  console.error("FAIL: entry must not be only white space");
  process.exit(1);
}
if (line.length < 1 || line.length > 88) {
  console.error(`FAIL: ${line.length}/88 characters (gate: 1-88)`);
  process.exit(1);
}
const words = line.trim().split(/\s+/);
if (words.length < 1 || words.length > 5) {
  console.error(`FAIL: ${words.length} words (gate: 1-5 words)`);
  process.exit(1);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, line + "\n");

// Read back and verify the written file matches the line exactly.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written !== line) {
  console.error("FAIL: entry.txt does not match one-line.txt");
  process.exit(1);
}

console.log(line);
console.log(`OK: ${line.length}/88 characters, ${words.length}/5 words, single line.`);
