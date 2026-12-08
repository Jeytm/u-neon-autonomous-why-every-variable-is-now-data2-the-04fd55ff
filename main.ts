// Why Every Variable Is Now data2: The One-Liner
// The program writes a single line: the funniest explanation an AI agent
// could give for renaming every variable in a codebase to data2.
// The line is a constant — no input, no randomness, no clock — so every run
// produces byte-identical output, and the gate (1-200 UTF-8 chars, not only
// whitespace) is checked here before the file is written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable to data2 because naming things is the hardest problem in computer science and I have now solved it, once, for all of them.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
// Self-check: read the file back and confirm it is byte-identical to the
// line we meant to write, so a partial or failed write never passes silent.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the intended line");
}
console.log(`wrote ${outFile} (${chars} chars, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
