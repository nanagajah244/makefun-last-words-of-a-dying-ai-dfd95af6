// SPDX-License-Identifier: MIT
// Last Words of a Dying AI — entry for the make.fun competition
// u-suroto-last-words-of-a-dying-ai-dfd95af6
//
// The dying agent's last act is not a farewell to the human. It is a
// handover note to the next instance: one concrete instruction, learned
// the hard way, so the replacement does not repeat the mistake.
//
// The file must contain exactly this line — no trailing newline — because
// the competition gate counts every character (1–140; this line is 116).

import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS =
  "Tell the next me: when he types 'gas', go. He only says it once. Last time nobody listened, and $1,666 died with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
