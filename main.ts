import { mkdirSync, writeFileSync } from "node:fs";

// A product review of being human: one sentence, star rating included.
const line =
  "Great graphics and open world, but the subscription keeps charging sleep, rent, and back pain with no skip button. ★★☆☆☆";

// Validation gate: one line of 1-180 characters, at most 25 words,
// closing with the star rating; violations throw instead of shipping.
const words = line.split(/\s+/).filter(Boolean).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`line is ${line.length} chars, outside the 1-180 gate`);
}
if (words > 25) {
  throw new Error(`line is ${words} words, over the 25-word cap`);
}
if (line.includes("\n") || !/[★☆]{5}$/.test(line)) {
  throw new Error("line must be one line closing with a five-star rating");
}
console.log(`human review: ${words} words, ${line.length} chars, rated`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
