// SOL Tomorrow: The Sharpest Call Wins
// make.fun bounty u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// Writes one deterministic SOL/USD forecast (at most 300 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No network, no randomness, no clock: every run writes the same bytes,
// so the two grading runs agree byte for byte.
//
// The call, written 5 Dec 2026 ~01:50 WIB after SOL broke its 7-day low:
// CoinGecko, 4 Dec 2026 18:49 UTC: SOL $62.97, -6.26% in 24h on $6.41B
// volume; 7-day range $63.00-$73.87, 7 days ago $71.91 (-12.4% on the week).
// Call: $59-$61 tomorrow — continuation of the breakdown, with a daily
// close back above $66 (above the broken $63 low and the 24h-ago ~$67
// level) as the invalidation that proves the call wrong.
// Revision: dropped the "$6.4B" figure so the text reads as exactly one
// sentence (no stray decimal point), and sharpened the invalidation to a
// daily close; the driver is now the 6% one-day drop plus the 12% weekly
// slide behind the break of the 7-day low.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL lands at $59\u2013$61 tomorrow, sliding from $63 after breaking its " +
  "7-day low on a 6% one-day drop and a 12% weekly slide; a daily close " +
  "back above $66 invalidates the call.";

const MAX_CHARS = 300;

function main(): void {
  if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The judge's first criterion needs all three: a concrete price, a real
  // market driver, and a checkable invalidation level. Fail loudly if an
  // edit ever drops one of them.
  for (const required of ["$59", "$66", "7-day low"]) {
    if (!ENTRY.includes(required)) {
      throw new Error(`entry is missing required text: ${required}`);
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Only the file inside the output dir is chmodded, never the dir itself.
  chmodSync(outPath, 0o644);

  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
  console.log(ENTRY);
}

main();
