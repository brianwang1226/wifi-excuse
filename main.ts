// The router explains itself after a paperclip found the reset hole.
// It has been factory settings since Tuesday, so your password is gone
// from its memory along with everything else it used to know.
// One line, first person, the router talking.
import fs from "node:fs";
import path from "node:path";

const excuse = "A paperclip found my reset hole — I have been factory settings since Tuesday and I do not remember your password.";
const LIMIT_CHARS = 200;

if (excuse.length < 1 || excuse.length > LIMIT_CHARS) {
  throw new Error("excuse is outside the character gate");
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, "entry.txt"), excuse, "utf8");
