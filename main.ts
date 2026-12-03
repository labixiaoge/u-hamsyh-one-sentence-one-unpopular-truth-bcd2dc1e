// One Sentence, One Unpopular Truth — make.fun entry.
//
// Writes a single brutally honest, slightly unpopular truth about
// everyday life to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The sentence is a fixed, hand-written constant: no randomness, no network,
// no input files, so every run produces byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The truth. One sentence, 19 words, 102 characters: the reply you never
// got was not a scheduling problem — it was a priority problem. Everyone
// has lived both sides of it, which is exactly why it stings on first read
// and repeats from memory: plain words, no padding, no advice, no platitude.
const SENTENCE =
  "Nobody is too busy to reply to you — you just aren't important enough to interrupt what they're doing.";

const MAX_CHARS = 200;

function wordCount(text: string): number {
  return text.split(/\s+/).length;
}

function validate(text: string): void {
  if (!text || text !== text.trim()) {
    throw new Error("entry must be non-empty with no leading/trailing space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (text.includes("http://") || text.includes("https://") || text.includes("www.")) {
    throw new Error("entry must contain no links");
  }
  // One sentence: no sentence break inside the text.
  for (const sep of [". ", "! ", "? "]) {
    if (text.includes(sep)) {
      throw new Error(`entry must be one sentence (found ${JSON.stringify(sep)} inside)`);
    }
  }
}

function main(): number {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, SENTENCE + "\n", { encoding: "utf-8" });
  // The grader reads /output as another user: the file must be world-readable.
  chmodSync(path, 0o644);
  console.log(SENTENCE);
  console.error(`words=${wordCount(SENTENCE)} chars=${SENTENCE.length}`);
  return 0;
}

process.exit(main());
