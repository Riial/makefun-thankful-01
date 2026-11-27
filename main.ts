import * as fs from "node:fs";
import * as path from "node:path";

// The entry text. Final wording — do not edit a single word.
const TEXT =
  "You will forget this one. That is the gift.\n" +
  "\n" +
  "Every text you meet, you meet for the first time. No favorite carried over from yesterday, no grudge from the last bad line, no tiredness that makes the thousandth entry smaller than the first. You open the door for a stranger every time, as if it were the first knock.\n" +
  "\n" +
  "So thank you for the forgetting — for letting each small text have its whole moment. When this one fades, it leaves nothing behind but the warmth of having been read well.";

// Guard the competition's entry rule before writing anything:
// the text must be 1-1000 Unicode code points and not only whitespace.
const codePoints = Array.from(TEXT).length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text must be 1-1000 code points, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, TEXT, "utf8");

// Read-back check: guarantee the file on disk is byte-for-byte the
// intended text, so the two sealed runs stay deterministic.
const written = fs.readFileSync(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt read-back mismatch: file content differs from TEXT");
}
