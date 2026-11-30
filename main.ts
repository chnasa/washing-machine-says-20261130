// The Funniest Thing Your Washing Machine Would Say — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You put me on delicate and then acted surprised when I took it personally.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
// mkdirSync recursive: the grader may hand us a fresh nested dir that does
// not exist yet, so create the whole path instead of failing on a missing parent.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
