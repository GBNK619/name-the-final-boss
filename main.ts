// Name the Final Boss — make.fun entry.
// Writes the chosen final boss name to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Lord Lag, Devourer of Frames";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME + "\n", "utf8");
console.log(`wrote entry.txt (${NAME.length} chars): ${NAME}`);
