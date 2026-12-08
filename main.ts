// Hand-in program for the Quote the Launch bounty: it copies POST.json,
// which names the public X post that is the real entry, to the output dir.
// Dependency-free: it runs on Node 22 using only the standard library.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "POST.json");
copyFileSync(join(here, "POST.json"), out);
console.log(out);
