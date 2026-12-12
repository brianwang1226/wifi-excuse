// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping entry.
// One line in the router's own voice: a paperclip found the reset hole,
// so the router has been factory settings since Tuesday and no longer
// remembers the password. Two beats: paperclip hits the reset hole, then
// the router has been factory settings since Tuesday. Gate 1-200 chars,
// 113 chars (56.5%). Entry text is the sealed draft; this revision only
// clarifies the comment.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "A paperclip found my reset hole — I have been factory settings since Tuesday and I do not remember your password.";

// Gate guard: the sealed scorer only accepts 1-200 chars, one line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
