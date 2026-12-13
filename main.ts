// One line: the thing you'd say to your boss if there were no
// consequences — naming the exact moment that earned it.
// At most 200 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "You renamed my deck 'final_v7_REAL', presented it as your vision at 9am, then pinged me at 2am asking why I hadn't started it — pick a lie and commit; at least the file did.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 200 characters", line.length <= 200],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Boss line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
