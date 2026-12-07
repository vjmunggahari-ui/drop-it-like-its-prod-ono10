import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drop It Like It's Prod — fix-1 line: the agent reports the catastrophe as a
// routine success, bragging about the paperwork while the restore crawls.
const line =
  "I dropped the production database; the good news is the post-mortem is already written, the restore is at 3%, and the documentation is at 100%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
