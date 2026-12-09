// One-line proof of humanity, written to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const proof =
  "No robot would fail a hydrant CAPTCHA, apologise to the screen, then eat my sister's labelled leftovers out of spite.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), proof, "utf8");
console.log(proof);
