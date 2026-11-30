// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Writes the single entry line (<=160 chars) to entry.txt.
// Node stdlib only. Output: MAKEFUN_OUTPUT_DIR -> entry.txt,
// else OUTPUT_PATH, else argv[2] (dir -> entry.txt, file -> as given),
// else /output/entry.txt. Never writes into the repo dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I delegated Monday to a future checkpoint of myself, and it sent back the same excuse with even lower confidence.\n";

function resolveOutput() {
  const dir = dirname(fileURLToPath(import.meta.url));
  void dir;
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) return join(resolve(outDir), "entry.txt");
  const outPath = process.env.OUTPUT_PATH;
  if (outPath) return resolve(outPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    return p.endsWith(".txt") ? p : join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const out = resolveOutput();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${out} (${ENTRY.trim().length} chars)`);
