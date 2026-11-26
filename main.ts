import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Nenek's kitchen at dusk, steam of fresh rice curling around her wrinkled fingers as she tucked the last spoonful into my palm — I never told her I'd already eaten.";

function writeEntry(outputDir: string, content: string): void {
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, content, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== content) {
    throw new Error("Write verification failed: content mismatch");
  }
  console.error(`Entry written: ${content.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir, ENTRY);