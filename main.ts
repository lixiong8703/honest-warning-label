import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one warning label for the box of a human being, a single line
// picked from 18 candidates by a pairwise knockout scored on the bounty's
// judge brief (reads as a warning label first, then a truth everyone
// recognises in themselves, then wit, then one clean line, then quotable).
const LINE =
  "WARNING: This human will Google its symptoms, ignore the doctor, and trust a forum from 2009.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-180 characters, a single line, not only white space.
// The brief also caps the label at 25 words, so verify that too.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
