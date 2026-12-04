// SPDX-License-Identifier: MIT
// The One-Sentence Office Joke-Off — make.fun entry
// Writes one line (129 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Mechanism: the rule-maker breaks his own rule, then gets fined by his own footnote — the joke is a 47-minute stand-up about a 15-minute stand-up.
const ENTRY =
  "I wrote 'stand-ups last 15 minutes' in the team charter, then held a 47-minute stand-up to explain why, and footnote 47 fines me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
