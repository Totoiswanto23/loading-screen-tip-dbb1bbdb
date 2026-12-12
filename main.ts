import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, max 25 words, loading-screen voice.
const entry =
  "Tip: Nobody knows the controls, so button-mash like everyone else through taxes, group chats, and mysterious knee noises.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.split(/\s+/).length} words) to ${outputDir}`);
