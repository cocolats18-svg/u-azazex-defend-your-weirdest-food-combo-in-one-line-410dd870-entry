// Defend Your Weirdest Food Combo in One Line
// Writes a single-line defense of a strange food pairing to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Peanut butter on a dill pickle works because the brine cuts the richness and the crunch answers the cream — one bite that argues with itself and wins.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
