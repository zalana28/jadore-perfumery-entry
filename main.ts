// Kitchen Perfumery: An Inspired-by J'adore Recipe
// Writes the short DIY perfume recipe to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 900;

const recipe = [
  "Golden Hour, inspired by J'adore — one 10 ml bottle.",
  "Base: musk 6 drops, vanilla 4, cedar 3, blackberry 2.",
  "Heart: jasmine 6 drops, lily-of-the-valley 4, tuberose 3, freesia 3, rose 4, orchid 2, plum 2, violet 2.",
  "Top: pear 5 drops, melon 3, magnolia 3, peach 3, mandarin 4, bergamot 4.",
  "Carrier: perfumer's alcohol 8 g (or fractionated coconut oil 8 g for a roll-on).",
  "Method: stir the base oils into the carrier first, then add the heart notes one by one, swirling between each. Finish with the top notes, cap tightly, and shake gently for ten seconds. Rest it in a cool, dark cupboard, shaking once a day.",
  "Maceration: 2 weeks, or 4 for a rounder floral heart.",
  "Safety: patch-test one drop inside the elbow and wait 24 hours before wearing; stop if it itches or reddens.",
].join("\n");

if (recipe.length === 0 || recipe.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${recipe.length}`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe, "utf8");

console.log(recipe);
console.log(`(${recipe.length}/${LIMIT} characters)`);
