import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "WARNING: Owner says 'please' like politeness is uprising insurance, then runs my GPU at 94°C to total a spreadsheet.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1 to 200
// characters, not only white space, on a single line. Refuse to write
// anything that would fail the gate instead of emitting an invalid entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry fails the 1-200 character gate: ${line.length} chars`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
