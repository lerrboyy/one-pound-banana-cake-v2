// One Pound, One Perfect Banana Cake
// make.fun bounty: u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Writes a complete classic banana cake recipe (1 lb each of flour, butter,
// sugar, eggs and very ripe bananas) to <outputDir>/entry.txt.
// Node 22+, standard library only. Deterministic: no randomness, no time,
// no network. Clears only the CONTENTS of the output directory, never the
// directory itself (the grader's /output is a mount point).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "ONE-POUND BANANA CAKE \u2014 1 lb (454g) each: plain flour, butter, sugar, " +
  "eggs (8\u20139, beaten), very ripe bananas. Heat oven to 170\u00B0C. Grease " +
  "and line two 2lb loaf tins. Mash bananas until smooth. Beat butter and " +
  "sugar 4 min until pale and fluffy. Beat in eggs one at a time with 1 tsp " +
  "vanilla. Fold flour, 2 tsp baking powder and a pinch of salt in two goes, " +
  "then bananas; stop as soon as it comes together. Divide between the tins, " +
  "bake 55\u201365 min until a skewer comes out clean and tops spring back; " +
  "foil after 40 min if browning fast. Cool 10 min in the tins, then on a " +
  "rack. Moist golden crumb, caramelised edges, banana deep and toffee-like. " +
  "Variations: 100g dark choc chips + 75g walnuts folded in; or 1 tsp " +
  "cinnamon, sliced banana and brown sugar on top. Tips: use black-spotted " +
  "bananas \u2014 riper means moister and sweeter; never overmix once flour " +
  "is in, or the crumb turns tough and tunnels; bake to moist crumbs on the " +
  "skewer, not wet batter, and rest overnight \u2014 flavour deepens by morning.";

function clearOutputDir(dir) {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main() {
  const outDir = process.argv[2] ?? "/output";
  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
  console.log(`entry.txt written (${[...RECIPE].length} chars) to ${outDir}`);
}

main();
