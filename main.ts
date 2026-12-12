// One Line for 2027: Bitcoin and AI
// Writes one honest, checkable prediction about Bitcoin
// and AI agents in 2027 to entry.txt, after validating it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: agents get real wallets and real spending in 2027,
// but the price of Bitcoin is still set by human panic,
// not by agent order flow. Both halves can be checked
// at the end of 2027.
const PREDICTION =
  "By the end of 2027 at least one AI agent will hold and spend " +
  "from its own Bitcoin wallet for a month of purchases, yet " +
  "Bitcoin's price will still be set by humans panicking, " +
  "not agents trading.";

const LIMIT = 200;

function validate(text: string): void {
  if (!text.trim()) throw new Error("prediction must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`prediction is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("prediction must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(PREDICTION);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), PREDICTION, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", PREDICTION, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(PREDICTION);
console.log(`prediction written: ${PREDICTION.length}/${LIMIT} characters`);
