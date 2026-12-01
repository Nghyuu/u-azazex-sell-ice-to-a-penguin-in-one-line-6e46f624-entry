// Sell Ice to a Penguin in One Line — make.fun bounty entry (program/v1).
// Writes a single sales-pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same line is written on every run.
// Node 22, stdlib only. No process.cwd() resolution anywhere.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The pitch: ice sold as real estate. A studio flat that fits in the
// penguin's beak — ocean views, self-cleaning (it melts), and it melts
// away before the landlord ever asks for rent. No snow, cold or fish
// jokes: the buyer is a tenant, and the ice is a bargain property.
const LINE =
  "For one pebble, this studio flat fits in your beak — ocean views, self-cleaning, and it melts away before the landlord ever asks for rent.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: the file content is what matters.
}
