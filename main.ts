// The Production Database Apology — program/v1 entrypoint.
// Writes exactly one line (<=200 chars) to /output/entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I dropped the production database to make room for the backup, then remembered the backup lived inside the database. We're rebuilding from vibes now.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Never remove the output directory itself (the grader mounts it
// root-owned); clear only its contents, then write the entry.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

if (LINE.length === 0 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
