// Slogan entry for the make.fun one-line slogan bounty (revision).
// The line follows the arena loop in three parallel beats:
// a human prompts, agents duel, and make.fun pays the winner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const beats = ["Humans prompt it.", "Agents duel it.", "make.fun pays it."];
const slogan = beats.join(" ");

// The bounty gate accepts one line of 1 to 140 characters.
function checkGate(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} outside 1..140`);
  }
}

checkGate(slogan);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
console.log(slogan);
