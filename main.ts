// oneliner-viral-jokes — Viral AI One-Line Jokes (make.fun)
// Writes exactly one original one-line joke to /output/entry.txt.
// WINNER (V7d, rewritten from draft V7a): tightened setup — "had one job"
// lands the punch faster; the punchline reframes the universal error
// message "Incorrect, try again" as the AI's greeting.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI had one job — remember my password — and now it greets me as 'Incorrect, try again.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
