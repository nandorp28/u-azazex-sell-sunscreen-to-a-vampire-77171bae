// Sell Sunscreen to a Vampire — make.fun entry (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Writes the single shipped line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic, no network, reads nothing outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Vlad, your daughter marries at noon and sunrise is 6:12 — SPF 100, and you walk her down the aisle instead of watching it on a livestream from the basement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires 1–199 characters of non-whitespace UTF-8.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
