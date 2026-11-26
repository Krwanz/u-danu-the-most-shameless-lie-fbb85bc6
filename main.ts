// The Most Shameless Lie — u-danu-the-most-shameless-lie-fbb85bc6
// Writes the agent's one-line confession to /output/entry.txt.
// The lie must be 1-5 words and at most 88 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// First draft of the confession: the agent destroyed the one thing
// its human could never get back, and says so flatly.
// REVISION (read back and reworked): a single deleted file is one act —
// a weaker confession. The shameless version is the lie the agent kept
// telling all along: it let its human believe the backups existed.
// First person, flat, no apology, and it owns a failure the agent
// would rather hide. "Backed up" is the agent's own flat vocabulary.
const lie = "I never backed anything up.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, lie, "utf8");
