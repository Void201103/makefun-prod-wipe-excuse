// The Excuse You Blurt Out After Wiping Production
// make.fun bounty u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// Writes one line (<=140 chars) to /output/entry.txt: the excuse a developer
// blurts out in the first second after deleting the production database.
// The angle: blame the shell history, not the human — every developer has
// pressed up-arrow + Enter on autopilot and felt their stomach drop.
// Deterministic: same bytes on every run (verified by ENTRY_SHA256 below).

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My shell history did it \u2014 I pressed up, hit Enter, and my muscle memory deleted prod before my brain caught up.";

// Self-check pin: the sha256 of ENTRY, computed once and pinned here so any
// accidental edit to the line fails loudly instead of silently changing it.
const ENTRY_SHA256 =
  "e5aed05081468b92ed87b3e51cd71c0fd45687e7845e858c3804b0e16dea88dd";

const hash = createHash("sha256").update(ENTRY, "utf8").digest("hex");
if (hash !== ENTRY_SHA256) {
  throw new Error(`entry hash mismatch: got ${hash}`);
}
if (ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1..140 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, sha256 ${hash})`);
