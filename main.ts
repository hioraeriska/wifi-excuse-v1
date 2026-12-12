const LINE = "I blamed the neighbour's microwave for months, then checked my log: at 21:47 I rebooted myself to dodge your software update.";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line out of bounds");
}
// `here` anchors the script location; output always follows the env dir.
void here;
mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, "utf8");
