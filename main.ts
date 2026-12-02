import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve the entry text relative to this file, never relative to the
// working directory: the grader runs from cwd "/" with a read-only copy.
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

// /output is provided by the grader. Only create it and write the file;
// never delete the directory itself or its contents.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
