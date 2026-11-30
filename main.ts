import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything relative to this script file, never process.cwd().
// The grader runs node /bot/main.ts from an arbitrary cwd with /bot read-only,
// so the only writable location is $MAKEFUN_OUTPUT_DIR.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? join(SCRIPT_DIR, "output"),
);

// One line, nothing more: a cat complaining about its human.
// Grievance: the laptop stole the cat's warm spot. Twist: the cat retaliates
// by sitting on the keyboard and charging rent in typos.
const LINE =
  "My human's laptop stole my warm spot, so I sit on the keyboard and charge rent in typos.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

function main(): void {
  validate(LINE);
  // Write ONLY to $MAKEFUN_OUTPUT_DIR. Never touch the script dir, and never
  // remove the output dir (the grader bind-mounts it; rmSync would EPERM).
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
}

main();
