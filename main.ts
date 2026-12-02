// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun entry (program/v1).
// Writes one original one-line excuse to /output/entry.txt.
//
// Deterministic: the same line, byte for byte, on every run.
// No randomness, no network, no clock, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a voice note was planned, but the sender was caught hiding in
// the pantry eating the other person's birthday cake straight from the box.
// One vivid scene, one concrete detail (the frosting-covered thumb), and a
// punchline that pretends the love still came through in a single letter.
// The excuse answers the exact situation — three heartfelt paragraphs met
// with a bare "k" — and the joke is that the reply was as small as the
// thumb that typed it was sticky.
const LINE =
  "I was going to send a voice note, but I was hiding in the pantry eating your birthday cake straight from the box, so I tapped k with a frosting-covered thumb and hoped the love would come through.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  // The gate measures the file as written, so validate the exact text
  // that lands in entry.txt (line plus its trailing newline): it must be
  // UTF-8 text of 1-280 characters, not only whitespace, and a single line.
  const text = LINE + "\n";
  if (text.length < 1 || text.length > 280 || LINE.trim().length === 0) {
    throw new Error(`entry text must be 1-280 characters, got ${text.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), text, "utf8");
}

main();
