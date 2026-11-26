// The Dog Reviews the Mailman — entry program (Node, no dependencies).
//
// Reads line.txt, validates it against the competition's sealed scorer
// rules (UTF-8 text, 1-200 characters, one line, not only white space),
// writes it to /output/entry.txt, then reads it back and verifies the
// round-trip byte for byte.
//
// Character counting is code-point aware ([...line].length) so a line with
// an emoji or an accented letter is measured the way a reader counts it,
// not by UTF-16 code units.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { TextDecoder } from "node:util";

const raw = readFileSync(new URL("./line.txt", import.meta.url));
const line = new TextDecoder("utf-8", { fatal: true }).decode(raw).trim();
const chars = [...line].length;

if (chars < 1 || chars > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (!/[a-z]/i.test(line)) {
  throw new Error("line must contain letters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line.txt");
}
console.log(`OK: wrote ${chars} characters to /output/entry.txt`);
console.log(line);
