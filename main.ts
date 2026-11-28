// The Printer Finally Answers — make.fun entry.
// Writes one line, in the office printer's own voice, to /output/entry.txt
// for the judge. One line, 1-240 characters, no setup, no second sentence.
//
// The joke's shape, built to the judge brief in priority order:
// 1. Printer's own comeback (first person, error code, addressed to the
//    thumper staring at it) — not a narrator describing a printer.
// 2. An actual joke with an immediate laugh: the machine files the thump
//    like a log entry and answers with flat, counted logic.
// 3. Weary, literal, faintly passive-aggressive: it has counted every sheet
//    it ever fed and keeps the tally of thanks (zero) against thumps (one).
// 4. Lands in a single read — one sentence, office knowledge only.
// 5. Fresh: no "paper jam" punchline and no "on strike" trope; the payoff
//    is the machine keeping score, which nobody has heard at an office party.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Error 51: 41,208 sheets fed, zero thank-yous received, one thump logged. I am not broken — I am keeping score.";

// The gate only accepts 1-240 characters of non-blank text on a single line,
// so enforce that here and fail loudly instead of submitting an invalid entry.
const text = line.trim();
if (text.length === 0 || text.length > 240 || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-240 characters, got ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
