// One Line, One Whole Story — entry program.
// Writes a single complete tiny story (one line, no trailing newline)
// to /output/entry.txt. The story is fixed and deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const story =
  "For a year Tom played his late wife's last voicemail every night before bed; tonight he deleted it, because at last he could hear her voice without it.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, story, "utf8");
console.log(`Wrote ${story.length} characters to ${outFile}`);
