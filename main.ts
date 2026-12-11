import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Thing Your Laptop Said Before Dying.
// Bounty brief: one line, at most 120 characters, first person, no quotes —
// the laptop's dying words.
//
// This program emits exactly that single line (plus a trailing newline) to
// entry.txt inside the output directory.

// The entry text: a survivor's farewell, aimed at the charger.
const ENTRY =
  "I survived 47,000 tabs, your ex's playlists, and three spills; tell the charger it was never enough.";

// Write the entry to <entryDir>/entry.txt, creating the directory if needed.
const entryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(join(entryDir, "entry.txt"), ENTRY + "\n", "utf8");
