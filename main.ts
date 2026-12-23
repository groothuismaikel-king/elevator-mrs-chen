import { mkdirSync, writeFileSync } from "node:fs";

// The joke here is a grudge, not a breakdown. This elevator has a memory,
// and the memory has a name: Mrs. Chen. Every morning at 8:03 she treats
// the cabin mirror like her private bathroom mirror and flosses in it,
// completely unbothered that the ride is shared space.
//
// So today the elevator collects its debt. It stops between floors 14
// and 15 — close enough to taunt everyone, far enough that nobody gets
// out — and lets her finally finish that routine in front of an
// audience: six trapped strangers with nowhere else to look. The
// punchline lands last, on purpose, because the revenge is the point.
//
// Length check, re-verified by hand: the line below is 141 characters,
// inside the 160 cap, one line, first person, spoken by the elevator.
const text =
  "I stopped between 14 and 15 because Mrs. Chen flosses in my mirror every morning at 8:03, and today she can finish for six trapped strangers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text + "\n");
