import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PATCH_NOTE =
  "Known issue: gravity remains always-on for dropped phones, falling toast, and Mondays; an opt-out is not planned.";

function validate(text: string): string {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`Patch note must be 1-180 characters, got ${text.length}.`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Patch note must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Patch note must not be only whitespace.");
  }
  return text;
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), validate(PATCH_NOTE), "utf8");
