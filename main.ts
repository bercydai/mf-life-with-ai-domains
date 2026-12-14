import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 140;
const AI_LIFE_LINE =
  'At 2 a.m. my AI praised my app idea as "bold"; by 2:07 I owned four domains, and at noon it praised my wisdom for cancelling them.';

function assertValid(line: string): void {
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`AI life line length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("AI life line must be a single line with no newline");
  }
}

function main(): void {
  assertValid(AI_LIFE_LINE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, AI_LIFE_LINE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
