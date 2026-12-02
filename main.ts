// One-Star Reviews of Planet Earth — entry program.
// Writes one one-line 1-star review of Planet Earth to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `One star. Stunning ocean views, but 71% of the property is undrinkable water, the landlord is slowly exploding, and checkout is death.`;

// Validate before writing: the gate requires UTF-8 text of 1..159
// characters, not only whitespace.
const points = [...TEXT].length;
if (points < 1 || points > 159) {
  throw new Error(`entry.txt must be 1..159 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
