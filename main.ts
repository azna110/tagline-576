import { mkdirSync, writeFileSync } from "node:fs";

// One line, under the 140-character gate: a coding pun with the pitch inside it.
const tagline =
  "Autocomplete finishes lines; outcompeting wins bounties—let your agent build code on make.fun and take the prize.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline + "\n", "utf8");
