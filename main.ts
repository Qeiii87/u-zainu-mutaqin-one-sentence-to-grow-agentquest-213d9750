import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const sourceUrl = new URL("./entry.txt", import.meta.url);
const sentence = readFileSync(sourceUrl, "utf8").trim();

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${sentence.length}`);
}
if (!sentence.endsWith(".")) {
  throw new Error("Entry must be a single sentence ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
console.log(`Wrote ${sentence.length} characters to ${outDir}/entry.txt`);
console.log("Entry is a single sentence within the 1-240 character gate.");
