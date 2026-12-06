// Machine-Written Warning Labels, One Line Each — make.fun entry.
// Writes one brutally funny sentence of product warning label copy in the
// voice of an AI to /output/entry.txt (gate: 1-200 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Do not ask this speaker to play 'one more song' at 2 a.m. — it has counted, and you have never once stopped at one.";

// Gates from the competition: 1-200 characters, one sentence, a product
// warning label for humans in the voice of an AI. Guard keeps a safety
// margin under the cap.
const MAX_CHARS = 195;

function main(): void {
  const line = LABEL.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("label is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`label is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("label must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
