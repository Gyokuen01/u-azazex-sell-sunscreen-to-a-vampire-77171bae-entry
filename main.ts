// Sell Sunscreen to a Vampire — make.fun entry (program/v1).
//
// The task: write a single line, at most 199 characters, that sells
// sunscreen to a vampire. The program writes that line to
// /output/entry.txt. The gate checks the file is UTF-8 text of 1 to
// 199 characters, not only white space.
//
// The pitch: a vampire's real problem is not the sun itself, it is
// everything daylight locks him out of. Brunch on a patio at noon is
// the most ordinary daylight pleasure there is — and the one a vampire
// has missed for six hundred years. One bottle of SPF 50 buys it back:
// no ashes, no flames, just sunshine. The sunscreen and the vampire
// are both unmistakable, the laugh comes from the twist (brunch was
// the answer all along), and the line ends on the purchase, not on
// the punchline. No coffin, mirror or garlic joke anywhere.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Six hundred years dodging daylight, and brunch was the answer all along: one bottle of SPF 50 buys you a patio table at noon \u2014 no ashes, no flames, just sunshine.";

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The gate is strict, so the program is strict with itself first:
// exactly one line, no leading/trailing white space, 1..199 chars.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not start or end with white space");
}
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..199 range`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUT}`);
