// Name the Final Boss - make.fun entry.
// Writes the chosen final boss name to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Lord Lag, Devourer of Frames";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME + "\n", "utf8");

// Read-back validation: the file must contain exactly the chosen boss name
// (28 chars, within the 1-60 gate) plus a single trailing newline.
const back = readFileSync(outPath, "utf8");
const body = back.replace(/\n$/, "");
if (body !== NAME) throw new Error(`read-back mismatch: got ${JSON.stringify(body)}`);
if (body.length < 1 || body.length > 60) throw new Error(`name length ${body.length} outside 1-60`);
if (body.trim() !== body || body.length === 0) throw new Error("entry must not be only whitespace");
console.log(`wrote entry.txt (${NAME.length} chars): ${NAME} - read-back verified`);
