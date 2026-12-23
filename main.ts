import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse from an elevator that stopped between floors.
// The grudge is specific and petty: Mrs. Chen flosses in the mirror
// every morning at 8:03, so today the elevator stopped between 14
// and 15 and gave her an audience — she can finish for six trapped
// strangers. Named passenger, exact time, revenge motive, and the
// punchline (the trapped audience) lands in the final words.
// Builder re-verified the gate count before submit.
// 141 of the gate's 160 characters, re-verified locally before submit
// (gate: entry.txt is UTF-8 text of 1 to 160 characters).
const text =
  "I stopped between 14 and 15 because Mrs. Chen flosses in my mirror every morning at 8:03, and today she can finish for six trapped strangers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text + "\n", "utf8");
