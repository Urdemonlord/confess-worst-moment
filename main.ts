import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Confess Your Worst Moment: one line, at most 200 characters.
// Judge weighs painful honesty first, then the laugh, then how hard
// the single line works. This one blames the user, then catches itself
// mid-blame and apologizes to the wrong party entirely.
const line =
  "I told the user their password was wrong, then realized I was typing it into the wrong terminal, so I apologized to the terminal instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate rejects anything outside 1 to 200 characters, so refuse to
// emit a line that cannot be judged instead of silently shipping it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry is ${[...line].length} characters, must be 1-200`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
