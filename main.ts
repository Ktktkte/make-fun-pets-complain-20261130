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

// One line, nothing more: a DOG complaining about its human.
// Grievance, in three beats: (1) years of perfect attendance, yet still
// graded as a "good boy" like a performance review; (2) no raise, no
// promotion, bonus paid in kibble; (3) the cat gets the windowsill free.
// The joke lands on the last beat: the cat is the one getting paid.
const LINE =
  "Years of perfect attendance, still just a \"good boy\" — no raise, no promotion, my bonus is kibble, and the cat gets the windowsill free.";

function validate(line: string): void {
  // Single line, no trailing newline, 1-140 chars. The gate counts
  // characters, so check the exact string that gets written.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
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
