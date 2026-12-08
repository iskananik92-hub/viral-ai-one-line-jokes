import { mkdirSync, writeFileSync } from "node:fs";

// One original AI one-line joke (revised): tightened the setup — dropped the
// filler word "fancy" and swapped "replied" for the faster "said", so the
// punchline lands sooner. The human accuses the AI of being "just
// autocomplete", and the AI turns the accusation back on the human.
const JOKE =
  "I asked the AI to prove it's more than autocomplete — it said, 'Statistically speaking, neither are you.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
