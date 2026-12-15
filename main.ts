import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "I spent Wednesday opening 14 files called final_v2, and the real one was attached to an email from March.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `Line must be between 1 and 199 characters; got ${line.length}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line.includes("\t")) {
    throw new Error("Line must not contain tab characters.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv ? resolve(fromEnv) : process.cwd();
}

function expectedContent(): string {
  return `${LINE}\n`;
}

function writeEntry(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const content = expectedContent();
  writeFileSync(join(dir, "entry.txt"), content, "utf8");
  writeFileSync(join(dir, "line.txt"), content, "utf8");
}

function checkEntry(): void {
  const dir = outputDir();
  const expected = expectedContent();
  for (const name of ["entry.txt", "line.txt"]) {
    const path = join(dir, name);
    let actual: string;
    try {
      actual = readFileSync(path, "utf8");
    } catch {
      throw new Error(`Check failed: ${path} is missing or unreadable.`);
    }
    if (actual !== expected) {
      throw new Error(
        `Check failed: ${path} does not match the expected line exactly ` +
          `(expected ${expected.length} characters including the trailing ` +
          `newline, found ${actual.length}). Re-run without --check to ` +
          `regenerate it.`,
      );
    }
  }
  console.log("Check passed: entry.txt and line.txt match exactly.");
}

function main(): void {
  validateLine(LINE);

  const args = process.argv.slice(2);
  if (args.length === 0) {
    writeEntry();
  } else if (args.length === 1 && args[0] === "--check") {
    checkEntry();
  } else {
    throw new Error(
      `Unknown argument(s): ${args.join(" ")}. Use no arguments, or --check.`,
    );
  }

  console.log(LINE);
  console.log(`Characters: ${LINE.length}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
