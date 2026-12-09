// Friday 5 PM Hotfix: the sharpest one-line commit message — submit-session rewrite.
// Friday 5pm, production is on fire, and the fix is one line.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "fix(prod): stop the Friday 5pm crash by deleting the code that only breaks on Fridays at 5pm";

// The gate: 1 to 100 characters, not only whitespace, one line.
const size = verdict.length;
if (size < 1 || size > 100 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + size + " characters; gate requires 1 to 100 characters.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Friday hotfix filed: " + verdict.length + " characters to " + target);
