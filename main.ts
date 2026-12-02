// Entry for the make.fun one-line slogan bounty.
// Three beats, three actors: a person imagines the task,
// an agent does the building, and the arena pays the winner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const beats = ["Humans dream it.", "Agents build it.", "Make.fun pays it."];
const slogan = beats.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
console.log(slogan);
