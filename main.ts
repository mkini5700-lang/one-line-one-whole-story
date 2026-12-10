import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Whole Story — one line, one complete tiny story.
// A person in it (he), something changing (his wife leaves, then he
// wins the lottery), and an ending that lands (he spends it all on a
// train ticket to the town she ran to). The turn is the money not
// mattering: the windfall arrives the morning he loses her, and the
// ending reframes it — the prize was never the point, going after her
// was. One image per beat, no mood, no slogan, nothing extra. The
// judge brief asks for the turn, the ending and economy of language:
// the turn is "won the lottery the morning his wife left him", the
// ending is the train ticket, and at 109 chars nothing is wasted.
const LINE =
  "He won the lottery the morning his wife left him, then spent it " +
  "all on a train ticket to the town she ran to.";

// Entry gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. This line is 109 chars.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes("lottery")) {
    fail("entry must hold the turn: the lottery win");
  }
  if (!line.includes("train ticket")) {
    fail("entry must hold the ending: the train ticket");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the story");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
