// Author's note — "The One Percent Excuse"
//
// Candidate A (rejected):
//   "I held 1% for three hours out of pure spite, and now I'm leaving
//    exactly when you need me most."
//   Painfully true (the 1% that lingers forever), but the punch is a
//   generic "worst possible moment" — no turn, no voice of its own.
//
// Candidate B (rejected):
//   "I gave you 1% and you spent it refreshing the same page. I am done
//    funding this lifestyle."
//   The blame is good and "funding this lifestyle" is a fresh turn, but
//   the setup spends half the line on what the user did instead of the
//   laptop's own last moment, so the excuse reads like a complaint
//   about the user rather than the laptop quitting.
//
// Candidate C (CHOSEN):
//   "You watched me hit 1% and kept scrolling, so this is my two weeks'
//    notice, effective immediately."
//   First-person laptop voice throughout, and it owns the death: the
//   laptop is not a victim of a dead battery, it is an employee handing
//   in its notice. The setup blames the owner with a specific, true
//   image (watching 1% arrive and scrolling anyway), and the punch is a
//   crisp contradiction — a two weeks' notice that takes effect at once.
//   Fresh angle: no cable, no unsaved work, no update gag; the joke is
//   the resignation itself, and it fits in one breath.
//
// Revision (second pass):
//   Changed "so this is my two weeks' notice" to "so consider this my two
//   weeks' notice". "This is" merely reports the notice; "consider this"
//   is the formal language of a resignation letter being handed over,
//   which sharpens the employee-quitting voice (criterion 3) and makes
//   the contradiction with "effective immediately" land harder. Same
//   length class, same setup, stronger punch.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watched me hit 1% and kept scrolling, so consider this my two weeks' notice, effective immediately.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
