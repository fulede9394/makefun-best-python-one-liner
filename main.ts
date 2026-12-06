// Best One Line of Python — entry generator.
// Writes one line of Python — a recursive deep-flatten one-liner that
// also demonstrates itself — to entry.txt inside the output directory
// make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The Python line and its limits live in one config object, so the
// code, its character cap and the output name are easy to audit
// together.
const pythonEntry = {
  // A recursive flattener: one comprehension that unwraps nested lists
  // of any depth, then calls itself on a nested sample to prove it.
  line:
    "f=lambda l:[x for i in l for x in (f(i) if isinstance(i,list) else [i])];print(f([1,[2,[3,4]],5,[[6,7]]]))",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 500,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid entry is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < pythonEntry.minChars) return false;
  if (countChars(text) > pythonEntry.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a second line would make the judge read two entries.
  return true;
}

async function buildEntry(): Promise<string> {
  const line = pythonEntry.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildEntry();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, pythonEntry.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
