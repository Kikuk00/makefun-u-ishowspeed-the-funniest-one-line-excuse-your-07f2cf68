/**
 * The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
 *
 * Joke mechanics: the umbrella speaks in first person and does not plead
 * fear of rain at all. Instead it files a specific grievance report —
 * 2 broken ribs from walking-stick duty, 200 nights dripping in the
 * bathtub, and one superstitious indoor opening "for luck" — then lands
 * the deadpan twist last: vanishing was not cowardice, it was taking
 * the taxi driver's pension — dry-trunk retirement as his 41st umbrella.
 * Concrete
 * numbers and umbrella-only humiliations keep it specific and quotable.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "After 2 broken ribs from being your walking stick, 200 nights dripping in your bathtub, and one indoor opening 'for luck,' I didn't vanish in the rain — I took the taxi driver's pension: dry-trunk retirement as his 41st umbrella.";

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line without newline characters.");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 chars, got ${ENTRY.length}.`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
