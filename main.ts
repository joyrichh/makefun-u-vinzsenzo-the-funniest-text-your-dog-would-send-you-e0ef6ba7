// The Funniest Text Your Dog Would Send You — one line, dog logic:
// a household "emergency" that is really a snack negotiation.
const fs = require("fs");
const path = require("path");

const line =
  "Emergency: the cheese drawer opened at 6:42 and closed with no cheese issued. I am requesting an investigation and one slice for my silence.";

// Validate the gate before writing: exactly one non-empty line, <= 160 chars.
if (!line || line.includes("\n") || line.length > 160) {
  throw new Error("entry line must be one non-empty line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, line + "\n");

// Read back and confirm what landed on disk is exactly the line.
const written = fs.readFileSync(outFile, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt read-back mismatch");
}
console.log(line);
