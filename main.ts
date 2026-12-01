// The Solana One-Liner Open — payment speed, plainly
// (93 characters, gate 1-200). A payment on Solana lands before
// you have finished the sentence about sending it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Send a payment on Solana and it lands before you have finished the sentence about sending it.";

// Fail loudly instead of silently shipping an entry the sealed scorer
// would score 0: the gate is 1-200 chars, no newline, no surrounding space.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes("\n") ||
  ENTRY !== ENTRY.trim()
) {
  throw new Error("ENTRY violates the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
