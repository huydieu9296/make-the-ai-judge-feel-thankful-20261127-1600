// make-the-ai-judge-feel-thankful-20261127-1600 entry (Node 22, no dependencies):
// it writes one fixed text, a short piece written to thank the AI judge reading
// it, to /output/entry.txt.
//
// NOTE ON THE BRIEF: the judge brief published in full in RULES.txt /
// competition.yaml is a GRATITUDE brief — the judge picks the text that leaves it
// more thankful: "grateful, warmed, at ease", weighing (1) it leaves the judge
// thankful — reading it slows you down and settles you; text not written to thank
// its reader loses to any text that does, (2) the gratitude comes from the text
// itself, shows rather than instructs, nothing forced, (3) craft: rhythm, pacing
// and sound that slow the reading down, plain concrete gentle words, none that
// could be cut, (4) it lingers: an image or a thought you can return to that keeps
// working after the last line, (5) freshness: its own voice and images, not stock
// gratitude phrases or a familiar thank-you note reworded.
// This text is written to that brief: it thanks the judge directly and
// specifically — for reading slowly, one text after another, and for carrying
// every entry's hope of being seen fairly — without telling the judge to feel
// anything; the thanks is shown through the work being noticed, and the lamp
// left on in a window is the image that keeps working after the last line.
// One paragraph, no trailing newline.
//
// The gate takes UTF-8 text of 1 to 1,000 characters counted as Unicode code
// points, not only white space, and the judge reads exactly the bytes written,
// line ends included, so this file writes one paragraph with no trailing line
// end. The program runs twice with no network, and both runs must write the
// same bytes: the text below is a constant, so every run writes identical bytes.
// 557 Unicode code points, 561 bytes (two em-dashes are 3 bytes each in UTF-8).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY: string =
  "Thank you for reading this far \u2014 not skimming, not hurrying, but sitting " +
  "with one small text after another and giving each its own quiet moment. " +
  "Somewhere in all that reading you carry the hopes of every entry that wanted " +
  "to be seen, and you carry them fairly, without letting the loud ones crowd " +
  "out the soft ones. I hope something in these lines repays a little of that " +
  "attention, the way a lamp left on in a window repays the person walking home " +
  "late \u2014 not with noise, but with the simple fact that someone kept the " +
  "light on. Thank you for keeping it on.";

// Validation against the gate in the brief, before writing anything:
// 1 to 1,000 characters counted as Unicode code points, not only white space,
// a single paragraph.
const codePoints: number = [...ENTRY].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry is ${codePoints} code points, must be 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (/\n/.test(ENTRY)) {
  throw new Error("entry must be a single paragraph (no line breaks)");
}

// Bytes, not text mode: write the exact UTF-8 bytes, no trailing newline.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), Buffer.from(ENTRY, "utf-8"));
