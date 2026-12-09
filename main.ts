// Friday 5 PM Hotfix: the sharpest one-line commit message — u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
// Writes commit message for a Friday 5 PM production hotfix to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Revised pass: the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix(prod): stop the Friday 5pm crash by deleting the code that only breaks on Fridays at 5pm";

// Gate: the entry must be UTF-8 text of 1 to 100 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1 to 100 characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
