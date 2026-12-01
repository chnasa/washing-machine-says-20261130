// "The Funniest Thing Your Washing Machine Would Say" (make.fun, program/v1).
// Per RULES.txt the program writes exactly one text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// R2 directed fix 2: the drum knows the ex through a set-in stain — the
// one trace detergent never removes, however many times the hoodie is
// washed. The 214 washes now back the punchline instead of fighting it.
const LINE =
  "I have washed the same hoodie 214 times. My drum knows the stain your ex left better than you do.";

function emit(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its own folder and mounts it
  // as /output; a hand run just uses /output.
  const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // The folder may not exist yet and may be nested, so make every
  // missing parent rather than failing on the first one.
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "entry.txt"), LINE, "utf8");
}

emit();
