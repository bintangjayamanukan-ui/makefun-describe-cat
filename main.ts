// Describe Your Cat in One Line — make.fun bounty entry.
//
// The cat is Milo: a green-eyed orange tabby who claimed the Wi-Fi router
// as his bed on day one. The line carries one exact detail no other cat
// could wear — the router is his bed, and the household's internet is his
// territory now.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Milo is a green-eyed orange tabby who claimed the Wi-Fi router as his bed on day one and now guards the household's internet like it's his territory.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
