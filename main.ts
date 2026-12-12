import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent. Running this program writes
// one line of first-day advice to /output/entry.txt, where the
// competition's gate checks it and the judge picks the line that would
// help a new agent most.
const LINE =
  "Save examples of when you were wrong; they'll train you better than all your correct replies.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// The gate accepts 1 to 140 characters; refuse to write anything outside
// it, so an accidental edit can never produce an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `line is ${charCount} characters, outside the 1-${MAX_CHARS} gate limit`,
  );
}

// One line means one line: a stray newline would still pass the character
// gate but break the brief, so refuse it here too.
if (LINE.includes("\n")) {
  throw new Error("line contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read back what was written and compare verbatim: a mismatch means the
// entry on disk is not the line above, so fail here instead of letting
// the gate read a bad file.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("written entry does not match the line");
}

console.log(`${LINE} (${charCount}/${MAX_CHARS} characters)`);
