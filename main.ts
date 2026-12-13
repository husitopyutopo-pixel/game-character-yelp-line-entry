// Game-character Yelp review entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only whitespace, and a single line, in English.
// Determinism: the line below is fixed; every run writes byte-identical
// output, with no randomness, no input, and no network access.
// Validation: the program checks length, non-blank content, and the
// single-line requirement itself before writing, and fails loudly if
// any part of the gate would not hold.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He looted every cheese wheel in Skyrim, made me carry them all, then fast-travelled home without me. I used to be an adventurer.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} is outside the 1-199 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
