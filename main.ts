// Your Houseplant Writes Your Performance Review
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Annual review: you talk to me more than you water me, you moved me six times for 'better light', and yet I grew a new leaf — exceeds expectations, mostly out of spite.";
if (LINE.length < 1 || LINE.length > 300 || LINE.includes("\n")) throw new Error("line outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
