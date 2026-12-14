import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I was on time until my elevator stopped at every floor to let in one man carrying a single grape each time.";

// One grape per floor: the smallest possible cargo, delivered at maximum delay.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
