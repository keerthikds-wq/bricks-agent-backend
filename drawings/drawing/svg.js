/** One sheet → SVG, for the phone's preview. Only what flutter_svg draws. */
const { W, H } = require("./sheet");
const n = (v) => Math.round(v * 100) / 100;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function svg(s, crop) {
    const X = n, Y = (y) => n(H - y), out = [];
    const st = (it) => `fill="${it.fill || "none"}"${it.fill ? ' fill-rule="evenodd"' : ""}${it.c ? ` stroke="${it.c}" stroke-width="${it.w}"` : ""}${it.dash ? ` stroke-dasharray="${it.dash.join(" ")}"` : ""}`;
    for (const it of s.items) {
        if (it.t === "line") out.push(`<line x1="${X(it.x0)}" y1="${Y(it.y0)}" x2="${X(it.x1)}" y2="${Y(it.y1)}" ${st(it)}/>`);
        else if (it.t === "poly") out.push(`<path d="${it.loops.map((l) => l.map(([x, y], i) => `${i ? "L" : "M"}${X(x)} ${Y(y)}`).join("") + (it.close ? "Z" : "")).join("")}" ${st(it)}/>`);
        else if (it.t === "circle") out.push(`<circle cx="${X(it.x)}" cy="${Y(it.y)}" r="${n(it.r)}" ${st(it)}/>`);
        else if (it.t === "arc") {
            const p = (a) => `${X(it.x + it.r * Math.cos((a * Math.PI) / 180))} ${Y(it.y + it.r * Math.sin((a * Math.PI) / 180))}`;
            out.push(`<path d="M${p(it.a0)}A${n(it.r)} ${n(it.r)} 0 ${it.sweep > 180 ? 1 : 0} 0 ${p(it.a0 + it.sweep)}" ${st(it)}/>`);
        } else if (it.t === "text") {
            if (it.bg) out.push(`<rect x="${n(it.box.x0 - 0.4)}" y="${Y(it.box.y1 + 0.3)}" width="${n(it.box.x1 - it.box.x0 + 0.8)}" height="${n(it.box.y1 - it.box.y0 + 0.3)}" fill="#FFFFFF"/>`);
            out.push(`<text x="${X(it.x)}" y="${Y(it.y)}" font-family="Figtree" font-size="${n(it.h / 0.7)}"${it.font === "B" ? ' font-weight="700"' : ""} fill="${it.c}"${it.al === "l" ? "" : ` text-anchor="${it.al === "c" ? "middle" : "end"}"`}${it.rot ? ` transform="rotate(-${it.rot} ${X(it.x)} ${Y(it.y)})"` : ""}>${esc(it.s)}</text>`);
        }
    }
    const b = crop || { x0: 0, y0: 0, x1: W, y1: H };
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(b.x0)} ${n(H - b.y1)} ${n(b.x1 - b.x0)} ${n(b.y1 - b.y0)}"><rect x="${n(b.x0)}" y="${n(H - b.y1)}" width="${n(b.x1 - b.x0)}" height="${n(b.y1 - b.y0)}" fill="#FFFFFF"/>${out.join("")}</svg>`;
}
module.exports = { svg };
