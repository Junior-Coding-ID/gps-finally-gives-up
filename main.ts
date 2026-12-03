import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 1. Locate entry.txt next to this file, independent of caller cwd.
const sourcePath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const rawText = readFileSync(sourcePath, "utf8");
const text = rawText.trimEnd();

// 2. Reject input with more than one line.
if (text.includes("\n")) {
  throw new Error("Entry must be exactly one line");
}

// 3. Reject input with wrong length.
if (text.length !== 67) {
  throw new Error("Entry must be exactly 67 characters long");
}

// 4. Reject input with any byte outside pure ASCII.
for (const ch of text) {
  if (ch.charCodeAt(0) > 127) {
    throw new Error("Entry must be pure ASCII");
  }
}

// 5. Resolve output directory from environment, with local fallback.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
const target = outDir + "/entry.txt";

// 6. Create output directory when missing, without deleting its content.
mkdirSync(outDir, { recursive: true });

// 7. Write cleaned text to output file.
writeFileSync(target, text, "utf8");

// 8. Read output file back, then compare it byte for byte with source text.
const back = readFileSync(target, "utf8");
if (back.length !== 67) {
  throw new Error("Output length must be exactly 67 characters");
}
if (back !== text) {
  throw new Error("Output differs from source");
}

console.log("Wrote " + text.length + " characters to " + target + " (verified identical)");
