// The Useless Invention Pitch Tank — SockSorter Pro entry (program/v1).
//
// Writes one pitch line to /output/entry.txt: a sock sorter that
// pairs your socks, then immediately loses one of each pair, so you
// always own exactly half a wardrobe. The joke is the product doing
// its job and then undoing it — plus a subscription that renews
// itself while the socks do not.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "Behold the SockSorter Pro: it pairs your socks, then immediately loses one of each pair, so you always own exactly half a wardrobe.";
const PUNCH = "The subscription renews itself. The socks do not.";

// One line, two beats: the sorter that halves your wardrobe, then
// the subscription that outlasts the product it serves.
const LINE = `${SETUP} ${PUNCH}`;

// The gate allows 1 to 200 characters; refuse to write an entry that
// would be invalid rather than shipping a line the scorer rejects.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
