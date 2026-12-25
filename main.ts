// One-line excuse for being late to work.
// The joke hinges on a workplace badge photo that looks far more
// awake than the employee presenting it at the security desk.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I arrived at 8:59, but my badge photo looked so awake security detained me for impersonating an employee.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (excuse.length < 1 || excuse.length > 140 || excuse.trim() === "") {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
chmodSync(outPath, 0o644);
console.log(excuse);
