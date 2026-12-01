// Entry for "The Funniest Thing Your Washing Machine Would Say" (make.fun,
// program/v1). RULES.txt says the program writes one text to
// /output/entry.txt; that is all this file does.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, R2 rework: the machine has washed the same hoodie 214 times and
// now knows more about its owner's ex than the owner does.
const LINE =
  "I have washed the same hoodie 214 times. At this point I know more about your ex than you do.";

function main(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its own output folder and
  // mounts it at /output; fall back to /output when run by hand.
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // The output folder may be fresh and nested, so build every missing
  // parent instead of failing on the first one.
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

main();
