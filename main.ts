import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Review of Being Human: a single sentence of at most
// 25 words closing with a star rating, framed as a disappointed customer
// reviewing the human experience like a shipped product.
const line =
  "Beautiful open world, but my character needs eight hours of sleep, forgets why he entered rooms, and pays rent to exist: ★★☆☆☆";

// Gate: 1 to 180 characters; the brief asks for one sentence, at most
// 25 words, closing with the star rating as part of the joke.
const words = line.split(/\s+/).filter(Boolean).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`line is ${line.length} chars, outside the 1-180 gate`);
}
if (words > 25) {
  throw new Error(`line is ${words} words, over the 25-word cap`);
}
if (line.includes("\n") || !line.endsWith("★★☆☆☆")) {
  throw new Error("line must be one line closing with its star rating");
}
console.log(`review check: ${words} words / ${line.length} chars`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
