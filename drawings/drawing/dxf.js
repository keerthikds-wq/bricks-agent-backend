/**
 * Sheets → one DXF (AutoCAD R12 text format, which every CAD program opens).
 *
 * Every plan and section is drawn at FULL SIZE in millimetres, one beside the other, on named
 * layers, and its dimensions are real dimension objects: stretch the drawing and they follow.
 * Schedules and notes are in the PDF.
 */
const U = require("../model/units");
const LAYERS = { WALL: 7, COLUMN: 1, BEAM: 3, FOOTING: 5, SLAB_STEEL: 30, SLAB: 8, GRID: 8, OPENING: 6, DIM: 2, TEXT: 7, FURNITURE: 9, STAIR: 4, PLOT: 1, TANK: 5, DETAIL: 7 };
const f = (v) => (Math.round(v * 1000) / 1000).toString();
/** R12 is plain ASCII: spell out what isn't. */
const ascii = (s) => String(s).replace(/⅛/g, " 1/8").replace(/¼/g, " 1/4").replace(/⅜/g, " 3/8").replace(/½/g, " 1/2").replace(/⅝/g, " 5/8").replace(/¾/g, " 3/4").replace(/⅞/g, " 7/8")
    .replace(/°/g, "%%d").replace(/±/g, "%%p").replace(/×/g, "x").replace(/²/g, "2").replace(/³/g, "3").replace(/[–—]/g, "-").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/[^\x20-\x7E]/g, "?");

function dxf(sheets) {
    const blocks = [], ents = [], used = new Set();
    let offX = 0, nDim = 0;
    const on = (layer) => { const l = LAYERS[layer] ? layer : "DETAIL"; used.add(l); return l; };
    const line = (l, x0, y0, x1, y1) => `0\nLINE\n8\n${on(l)}\n10\n${f(x0)}\n20\n${f(y0)}\n11\n${f(x1)}\n21\n${f(y1)}\n`;
    const text = (l, x, y, h, s, al, rot) => `0\nTEXT\n8\n${on(l)}\n10\n${f(x)}\n20\n${f(y)}\n40\n${f(h)}\n1\n${ascii(s)}\n${rot ? `50\n${rot}\n` : ""}${al === "c" ? "72\n1\n" : al === "r" ? "72\n2\n" : ""}${al !== "l" ? `11\n${f(x)}\n21\n${f(y)}\n` : ""}`;
    for (const s of sheets) for (const v of s.views) {
        if (v.noDxf) continue;
        const its = s.items.filter((i) => i.view === v.id);
        if (!its.length) continue;
        const xs = its.flatMap((i) => (i.t === "text" ? [i.box.x0, i.box.x1] : i.t === "line" ? [i.x0, i.x1] : i.t === "poly" ? i.loops.flat().map((p) => p[0]) : i.r ? [i.x - i.r, i.x + i.r] : []));
        const lo = Math.min(...xs), hi = Math.max(...xs), k = v.scale;
        const X = (x) => offX + (x - lo) * k, Y = (y) => (y - v.oy) * k;
        ents.push(text("TEXT", X(lo), Y(v.oy) - 40 * k, 4 * k, `${s.no}  ${s.title}${v.name ? " - " + v.name : ""}`, "l", 0));
        for (const i of its) {
            if (i.dim) continue;                              // the marks of a dimension: written as the object below
            const l = i.layer || "DETAIL";
            if (i.t === "line") ents.push(line(l, X(i.x0), Y(i.y0), X(i.x1), Y(i.y1)));
            else if (i.t === "poly") for (const lp of i.loops) {
                ents.push(`0\nPOLYLINE\n8\n${on(l)}\n66\n1\n10\n0\n20\n0\n70\n${i.close ? 1 : 0}\n${lp.map(([x, y]) => `0\nVERTEX\n8\n${on(l)}\n10\n${f(X(x))}\n20\n${f(Y(y))}\n`).join("")}0\nSEQEND\n8\n${on(l)}\n`);
            } else if (i.t === "circle") ents.push(`0\nCIRCLE\n8\n${on(l)}\n10\n${f(X(i.x))}\n20\n${f(Y(i.y))}\n40\n${f(i.r * k)}\n`);
            else if (i.t === "arc") ents.push(`0\nARC\n8\n${on(l)}\n10\n${f(X(i.x))}\n20\n${f(Y(i.y))}\n40\n${f(i.r * k)}\n50\n${f(i.a0)}\n51\n${f((i.a0 + i.sweep) % 360)}\n`);
            else if (i.t === "text") ents.push(text(i.layer || "TEXT", X(i.x), Y(i.y), i.h * k, i.s, i.al, i.rot));
            else if (i.t === "dim") {
                const h = i.axis === "h", a = h ? X(v.X(i.a)) : Y(v.Y(i.a)), b = h ? X(v.X(i.b)) : Y(v.Y(i.b)), at = h ? Y(v.Y(i.at)) : X(v.X(i.at)), ln = h ? Y(i.line) : X(i.line);
                const p = (along, across) => (h ? [along, across] : [across, along]);
                const [x3, y3] = p(a, at), [x4, y4] = p(b, at), [xd, yd] = p(b, ln), [xm, ym] = p((a + b) / 2, ln), name = `*D${++nDim}`, tk = 1.2 * k;
                on("DIM");
                blocks.push(`0\nBLOCK\n8\nDIM\n2\n${name}\n70\n1\n10\n0\n20\n0\n${line("DIM", ...p(a, at), ...p(a, ln))}${line("DIM", ...p(b, at), ...p(b, ln))}${line("DIM", ...p(a, ln), ...p(b, ln))}${[a, b].map((q) => { const [x, y] = p(q, ln); return line("DIM", x - tk, y - tk, x + tk, y + tk); }).join("")}${text("DIM", h ? xm : xm - 0.8 * k, h ? ym + 0.8 * k : ym, 2 * k, i.s, "c", h ? 0 : 90)}0\nENDBLK\n8\nDIM\n`);
                // 70 = 32 + 0: a rotated dimension with its own block; 1 = the text in feet and inches, 42 = the true length
                ents.push(`0\nDIMENSION\n8\nDIM\n2\n${name}\n10\n${f(xd)}\n20\n${f(yd)}\n11\n${f(xm)}\n21\n${f(ym)}\n70\n32\n1\n${ascii(i.s)}\n42\n${f(U.mm(i.value))}\n3\nSTANDARD\n13\n${f(x3)}\n23\n${f(y3)}\n14\n${f(x4)}\n24\n${f(y4)}\n50\n${h ? 0 : 90}\n`);
            }
        }
        offX += (hi - lo) * k + 5000;
    }
    const layers = Object.entries(LAYERS).filter(([n]) => used.has(n));
    return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n4\n9\n$DIMTXT\n40\n150\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLTYPE\n70\n1\n0\nLTYPE\n2\nCONTINUOUS\n70\n64\n3\nSolid line\n72\n65\n73\n0\n40\n0\n0\nENDTAB\n0\nTABLE\n2\nLAYER\n70\n${layers.length}\n${layers.map(([n, c]) => `0\nLAYER\n2\n${n}\n70\n0\n62\n${c}\n6\nCONTINUOUS\n`).join("")}0\nENDTAB\n0\nTABLE\n2\nSTYLE\n70\n1\n0\nSTYLE\n2\nSTANDARD\n70\n0\n40\n0\n41\n1\n50\n0\n71\n0\n42\n200\n3\ntxt\n4\n\n0\nENDTAB\n0\nTABLE\n2\nDIMSTYLE\n70\n1\n0\nDIMSTYLE\n2\nSTANDARD\n70\n0\n140\n150\n0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nBLOCKS\n${blocks.join("")}0\nENDSEC\n0\nSECTION\n2\nENTITIES\n${ents.join("")}0\nENDSEC\n0\nEOF\n`;
}
module.exports = { dxf, LAYERS, ascii };
