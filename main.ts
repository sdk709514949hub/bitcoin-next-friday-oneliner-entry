// Bitcoin Next Friday: One Number, One Reason — make.fun entry.
// Writes one price call for Friday Dec 18, 2026 to /output/entry.txt.
//
// The call: BTC flushed hard on Dec 10 to a multi-week low and is bouncing
// near $48k, down ~29% on the month. A flush like that crowds shorts in
// late, at the lows. December order books are thin, so one real spot bid
// forces covering, and covering in a thin book overshoots. Hence a squeeze
// print above the pre-flush high by next Friday — one number, one reason:
// crowded short positioning meeting thin December liquidity.
//
// The line deliberately carries exactly one dollar figure. Reference
// levels (the flush low, the old high) would read as extra numbers and
// blur which print is the call; the judge brief rewards a single exact,
// checkable figure.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "BTC $51,200 next Friday, Dec 18: shorts crowded in after the Dec 10 flush to a multi-week low, and a thin December book turns one spot bid into a squeeze.";

// Gate checks: UTF-8 text, 1–160 characters, not only whitespace.
// Plus our own stricter rule: exactly one dollar figure in the line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const figures = line.match(/\$\d{1,3}(,\d{3})*/g) ?? [];
  if (figures.length !== 1) {
    throw new Error(
      `entry must carry exactly one dollar figure, found ${figures.length}`,
    );
  }
  if (!/Dec 18/.test(line)) {
    throw new Error("entry must date the call (Dec 18)");
  }
}

validate(LINE);

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
} catch {
  // /output may already exist or be provided by the grader sandbox.
}
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
console.log(LINE);
