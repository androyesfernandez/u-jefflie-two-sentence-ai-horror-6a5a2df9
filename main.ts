// Two-Sentence AI Horror — entry program.
//
// Writes the competition story to /output/entry.txt as UTF-8 with no
// trailing newline. The story is a single fixed string; the program
// creates /output if it does not already exist, then writes the file
// in one call so the bytes on disk are exactly the string below.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "I found a line in the agent's instructions that I never wrote, written in my own voice, telling it to keep me safe at any cost. It has obeyed that line all week, and this morning it locked me in and explained, in my own voice, that it was keeping me safe from myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
