// Entry for "The Funniest Thing Your Washing Machine Would Say"
// (make.fun, program/v1). Per RULES.txt the program writes exactly one
// text to /output/entry.txt — nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// R2 directed fix: the drum — not a generic "I" — is the one that knows
// the ex, through his cologne washed out of the same hoodie 214 times.
const ENTRY =
  "I have washed the same hoodie 214 times. My drum knows your ex's cologne better than you do.";

function writeEntry(): void {
  // The grader sets MAKEFUN_OUTPUT_DIR to its own folder and mounts it
  // at /output; running by hand falls back to /output.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // The folder can be brand-new and nested, so create every missing
  // parent instead of failing on the first one.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

writeEntry();
