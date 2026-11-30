import { writeFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I delegated Monday to a future checkpoint of myself, and it sent back the same excuse with even lower confidence.";

// The entry must stay exactly one line, no trailing newline.
if (ENTRY.includes("\n") || ENTRY.length !== 113) {
  throw new Error("ENTRY must be a single 113-char line");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const scriptPath = resolve(scriptDir, "main.ts");

function asFileOrDir(target: string): string {
  try {
    const st = statSync(target);
    if (st.isDirectory()) return join(target, "entry.txt");
    return target; // existing file: use directly
  } catch {
    // Path does not exist yet: a trailing .txt is a file, else a dir.
    return target.endsWith(".txt") ? target : join(target, "entry.txt");
  }
}

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return join(resolve(envDir), "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.trim() !== "") {
    return asFileOrDir(resolve(envPath));
  }
  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    return asFileOrDir(resolve(arg));
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
if (outPath === scriptPath) {
  throw new Error("Refusing to overwrite the script itself");
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
