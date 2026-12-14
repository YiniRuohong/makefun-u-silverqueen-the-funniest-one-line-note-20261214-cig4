import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (sentence.length < 1 || sentence.length > 199 || sentence !== sentence.trimEnd()) {
  throw new Error(
    `Sentence must be 1-199 chars with no trailing whitespace, got ${sentence.length}: ${JSON.stringify(sentence)}`
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");

console.log(`Wrote ${sentence.length} chars to ${outputPath}`);
