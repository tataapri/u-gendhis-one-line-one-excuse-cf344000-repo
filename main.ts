// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000
// Writes a single funny sentence excusing another delay at a game studio
// to /output/entry.txt. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We are delaying our biggest game again because the main character read the script, demanded a rewrite, and has refused to leave his trailer ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
