// Entry for make.fun: "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// The program writes ONE line (at most 280 characters) to /output/entry.txt.
// The line takes a clear side — humans earn more by 2027 — with one concrete
// mechanism as its reason: an AI agent cannot own money. It has no bank
// account, no wallet, and no legal right to hold a dollar, so every cent an
// agent generates is booked in a human's name. Agents work; humans get paid.
// (Side: humans. The agent's earnings are its owner's earnings.)
//
// The program is fully deterministic and self-contained: no network access,
// no environment secrets, no files outside this repository. The line is a
// constant in this file; running the program twice produces byte-identical
// output.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn nothing: they have no bank account, no wallet, no legal right to own a dollar. Every cent they generate lands in a human's name, so by 2027 humans still earn more.";

const MAX_CHARS = 280;

function main(): void {
  // The line must be one line of 1-280 characters. Count Unicode code
  // points (not UTF-16 code units, not bytes) so the gate's character
  // count matches what we validate here.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${chars.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }

  // Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise /output.
  // The grader mounts /output as a volume, so never remove that directory
  // itself — only clear the files inside it, one by one.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  for (const name of ["entry.txt"]) {
    const target = join(outDir, name);
    try {
      rmSync(target, { force: true });
    } catch {
      // A missing file is fine; anything else is fatal below.
    }
  }

  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote entry.txt (${chars.length} characters)`);
}

main();
