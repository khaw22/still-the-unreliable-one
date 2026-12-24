// One Line From Your Suitcase After the Trip — make.fun bounty entry.
// The suitcase speaks: a snapped zipper pull, a paperclip repair on
// day two, and the owner still calls the suitcase unreliable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You fixed my snapped zipper pull with a paperclip on day two and still call me the unreliable one.";

function assertGate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`gate: line length ${line.length} outside 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  // Printable ASCII only, already trimmed: character count then equals
  // byte count, so the smaller-text tie-break reads exactly as written.
  if (line !== line.trim() || /[^\x20-\x7e]/.test(line)) {
    throw new Error("gate: line must be trimmed printable ASCII");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to entry.txt`);
