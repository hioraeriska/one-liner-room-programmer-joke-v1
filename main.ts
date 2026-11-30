// The One-Liner Room: Funniest Programmer Joke.
// Writes one programmer one-liner (capped at 140 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our daily standup ran so long the sprint ended halfway through it, so we renamed the meeting a retrospective and went home.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
