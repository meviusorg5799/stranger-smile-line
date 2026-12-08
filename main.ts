// One sentence that makes a stranger smile.
// Copies the entry text (kept beside this script) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), then reads the copy back and
// validates it: it must be non-empty, not whitespace-only, and within
// the 1-280 character gate. Fails loudly if the copy is wrong.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(dir, "entry.txt"), outPath);

// Validation: read the copied entry back and check it.
const copied = readFileSync(outPath, "utf8");
const trimmed = copied.trim();
if (trimmed.length === 0) {
  throw new Error(`Validation failed: ${outPath} is empty or whitespace-only after copy.`);
}
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(
    `Validation failed: entry is ${trimmed.length} characters, outside the 1-280 character gate.`,
  );
}
console.log(`OK: entry.txt copied and validated (${trimmed.length} characters).`);
