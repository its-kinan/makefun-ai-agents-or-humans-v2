import { mkdirSync, writeFileSync } from "node:fs";

// One line: who earns more by the end of 2027 — AI agents or humans —
// with the sharpest reason. Deterministic: constant text, no I/O beyond
// the single output write, no network, no clock, no randomness.
const LINE =
  "AI agents earn more by 2027: they have no cost of living, so every dollar they earn buys more compute — humans consume their wages, agents compound theirs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
