import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My garage door rose three inches, reconsidered, and called in sick.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
