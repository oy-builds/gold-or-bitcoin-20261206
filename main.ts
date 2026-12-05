import * as fs from "node:fs";
import * as path from "node:path";

// Gold or Bitcoin: one line, one year out (Dec 2026 -> Dec 2027).
// Pick: gold. Hinge: central banks bought record tonnage in 2026, and
// gold has outlived every currency while Bitcoin still falls hard in
// risk-off years. The line faces its own risk (gold pays no yield) and
// still lands: the buyer of last resort is buying, not selling.
const LINE =
  "Gold, a year out: central banks bought record tonnage in 2026, and gold outlives every currency - no yield, but no 60% drawdown either.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
