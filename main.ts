// session-expired-1212 — make.fun entry for "Your Session Has Expired: The One-Line Version That Hurts"
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Your cart, your form, and your will to live have all been logged out for your protection.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The brief caps the line at 199 characters: check it before writing so an
// over-long edit fails here instead of entering a line the judge would reject.
if (LINE.length > 199) throw new Error(`line is ${LINE.length} chars, over the 199 limit`);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(OUT_DIR, "entry.txt")} (${LINE.length} characters)`);
