/**
 * Render SVG drawings to PNG with headless Chrome, to look at them.
 *
 *   node eval/wadi/svgToPng.js <file.svg>... (writes <file>.png beside each)
 *
 * Uses an isolated, throwaway Chrome profile in the OS temp dir.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const CHROME = process.env.CHROME || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("Chrome not found (set CHROME)"); process.exit(1); }

for (const svg of process.argv.slice(2)) {
    const src = fs.readFileSync(svg, "utf8");
    const vb = src.match(/viewBox="([\d.\s-]+)"/);
    const [, , w0, h0] = vb ? vb[1].trim().split(/\s+/).map(Number) : [0, 0, 1200, 900];
    const scale = Math.min(1600 / w0, 1600 / h0, 4);
    const W = Math.round(w0 * scale), H = Math.round(h0 * scale);
    const html = path.join(os.tmpdir(), `svg2png_${process.pid}.html`);
    fs.writeFileSync(html, `<html><body style="margin:0;background:#fff"><img src="file:///${path.resolve(svg).replace(/\\/g, "/")}" style="width:${W}px;height:${H}px"></body></html>`);
    const png = svg.replace(/\.svg$/, ".png");
    const before = fs.existsSync(png) ? fs.statSync(png).mtimeMs : 0;
    try {
        execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(os.tmpdir(), "bricks-eval-chrome")}`, "--hide-scrollbars",
            `--window-size=${W},${H}`, `--screenshot=${path.resolve(png)}`, `file:///${html.replace(/\\/g, "/")}`], { stdio: "ignore", timeout: 120000 });
    } catch (e) {
        // headless Chrome on Windows sometimes lingers after writing the shot
        if (!(fs.existsSync(png) && fs.statSync(png).mtimeMs > before)) throw e;
    }
    console.log(`${png} (${W}×${H})`);
}
