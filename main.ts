import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard for a museum in 3026: object label (name, materials, date) ...
const label = "Smart Bulb (glass, circuitry, c. 2026)";
// ... followed by the curator's one-sentence explanation.
const explanation =
  "installed to be switched on by telephone from another room, it required a home network, an account and a software update to perform, less reliably, the office of the wall switch it had replaced.";

// Label and explanation joined by a colon: one sentence, one line.
const entry = `${label}: ${explanation}`;

// Bounty rules: 1..280 characters, not whitespace-only, a single sentence.
function validate(text: string): string[] {
  const problems: string[] = [];
  const length = [...text].length; // count code points, not UTF-16 units
  if (length < 1 || length > 280) problems.push(`length ${length} is outside 1..280`);
  if (text.trim() === "") problems.push("empty or whitespace-only");
  if (/[\r\n\v\f\u0085\u2028\u2029]/.test(text)) problems.push("contains a line break");
  if (!/[.!?]$/.test(text)) problems.push("does not end with terminal punctuation");
  if (/[.!?]\s+[A-Z]/.test(text)) problems.push("looks like more than one sentence");
  return problems;
}

const problems = validate(entry);
if (problems.length > 0) {
  throw new Error(`invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
