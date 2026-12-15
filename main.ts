import { mkdirSync, writeFileSync } from "node:fs";

// Whole-gram formula: every amount reads on an ordinary 1g kitchen scale,
// and the parts sum to exactly 100g, so percentages need no calculator.
const ingredients: Array<[string, number]> = [
  ["blackcurrant", 1],
  ["pear", 1],
  ["iris", 1],
  ["jasmine", 2],
  ["orange blossom", 1],
  ["praline", 3],
  ["vanilla", 3],
  ["patchouli", 1],
  ["tonka bean", 2],
  ["perfumer's alcohol", 85],
];

const entry = [
  "Sweet Iris Kitchen-Belle (100g, La Vie Est Belle-inspired)",
  "Use cosmetic-grade accords/oils within supplier skin limits. Top: blackcurrant 1g, pear 1g. Heart: iris 1g, jasmine 2g, orange blossom 1g. Base: praline 3g, vanilla 3g, patchouli 1g, tonka bean 2g. Perfumer's alcohol 85g. Total 100g (15% scent, whole grams): fruity opening, powdery floral heart, sweet praline-vanilla base.",
  "1) Clean dry jar on scale, tare; weigh in base, heart, then top, taring after each. 2) Add alcohol away from flames, stir 1 minute, cap, shake 20 seconds, label/date. 3) Macerate 14 days cool and dark; shake daily in week 1. 4) Rest 2 days, decant to glass spray bottles; if cloudy, chill overnight and coffee-filter.",
  "Patch test: spray a little on inner forearm, wait 24 hours; do not wear if irritation occurs.",
].join("\n");

// Validate against the gate and the recipe brief before writing.
const total = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (total !== 100) throw new Error(`ingredients sum to ${total}g, not 100g`);
for (const [name, grams] of ingredients) {
  if (!entry.toLowerCase().includes(`${name} ${grams}g`)) {
    throw new Error(`missing or mismatched amount for ${name}`);
  }
}
const chars = [...entry].length;
if (chars < 1 || chars > 800) throw new Error(`entry is ${chars} chars`);
if (!entry.trim()) throw new Error("entry is blank");
if (!entry.split("\n").at(-1)?.startsWith("Patch test:")) {
  throw new Error("entry must end with the patch-test note");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${total}g total)`);
