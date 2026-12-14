// Phone Battery Verdict — one deadpan line from a battery at 3%.
// Deterministic: writes the same fixed entry text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3% because you used my flashlight to find the charger in your other hand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
