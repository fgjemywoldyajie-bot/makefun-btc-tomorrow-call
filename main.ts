// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// Call: BTC grinds toward $50,000 into the Fed meeting; dies below $44,000.
// Voice: a price call with its invalidation printed on the label.
// Draft two: push toward $50,000, Fed decision on 9 December, quantum panic fading.
// A daily close under $44,000 kills the call — stated up front, not buried.
// Kept short on purpose: the gate allows 400 characters, no more.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Bitcoin pushes toward $50,000 ahead of the Fed's 9 December decision as quantum panic fades; a daily close under $44,000 kills the call.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
