/**
 * Convert the sample buildings to Wadi designs, one JSON per building.
 *
 *   node eval/wadi/convert.js <out-dir>
 *
 * The JSON is then checked with Wadi's own validator and renderer (see
 * eval/wadi/README.md) — the proof that the converter's output is what the
 * Wadi engine accepts, not just what our tests expect.
 */
const fs = require("fs");
const path = require("path");
const { all } = require("./sampleBuildings");
const { planToWadi } = require("../../Utils/planToWadi");

const out = process.argv[2];
if (!out) { console.error("usage: node eval/wadi/convert.js <out-dir>"); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
for (const b of all()) {
    const r = planToWadi(b.floors, { name: b.name, plot: b.plot, setbacks: b.setbacks, kind: b.kind });
    fs.writeFileSync(path.join(out, `${b.name}.json`), JSON.stringify(r.config, null, 1));
    console.log(`${b.name}: ${r.config.floors.length} floors, ${r.issues.length} issue(s)${r.issues.length ? `\n   - ${r.issues.join("\n   - ")}` : ""}`);
}
