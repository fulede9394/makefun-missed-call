// Writes the one-line excuse for the missed 9 AM call to entry.txt.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const apology = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 120,
  excuse:
    "Sorry — my neighbor's toddler locked me on the balcony in my bathrobe at 8:40, and the fire department just left.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

// The toddler has been spoken to. The bathrobe has retired.
async function sendApology(): Promise<void> {
  const text = validate(apology.excuse, apology.cap);
  await mkdir(apology.outDir, { recursive: true });
  await writeFile(join(apology.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await sendApology();
