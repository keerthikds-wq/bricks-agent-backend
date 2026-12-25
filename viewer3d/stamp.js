// After a build: put each asset's content hash in index.html (viewer3d.js?v=…),
// so a phone never runs a stale viewer after a deploy. index.html itself is
// served no-cache (index.js); the stamped assets can then be cached for long.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dist = path.join(__dirname, "dist");
const html = path.join(dist, "index.html");
let s = fs.readFileSync(html, "utf8");
for (const file of ["viewer3d.js", "viewer3d.css"]) {
  // the light solver is fetched with the viewer's own stamp (light.js), so either changing renews both
  const own = crypto.createHash("sha256").update(fs.readFileSync(path.join(dist, file)));
  if (file === "viewer3d.js") own.update(fs.readFileSync(path.join(dist, "baker.js")));
  const hash = own.digest("hex").slice(0, 10);
  const re = new RegExp(`${file.replace(".", "\\.")}(\\?v=[a-f0-9]+)?`, "g");
  if (!re.test(s)) throw new Error(`${file} is not referenced in index.html`);
  s = s.replace(re, `${file}?v=${hash}`);
  console.log(`${file} → v=${hash}`);
}
fs.writeFileSync(html, s);
