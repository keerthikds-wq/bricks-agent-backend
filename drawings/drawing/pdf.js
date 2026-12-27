/** Sheets → one PDF: vector, true size, fonts embedded, and the same bytes for the same sheets. */
const { W, H, PT, FONTS } = require("./sheet");
const K = 72 / 25.4;

function pdf(sheets, { title = "Drawing set", author = "Bricks Agent", date = new Date(0) } = {}) {
    const PDFDocument = require("pdfkit");
    const doc = new PDFDocument({ size: [W * K, H * K], margin: 0, autoFirstPage: false, info: { Title: title, Author: author, Creator: "Bricks Agent", Producer: "Bricks Agent", CreationDate: date, ModDate: date } });
    const out = [];
    doc.on("data", (d) => out.push(d));
    const done = new Promise((ok, bad) => { doc.on("end", () => ok(Buffer.concat(out))); doc.on("error", bad); });
    doc.registerFont("R", FONTS.R); doc.registerFont("B", FONTS.B);
    const X = (x) => x * K, Y = (y) => (H - y) * K;
    const paint = (it) => {
        if (it.w) doc.lineWidth(it.w * K);
        if (it.dash) doc.dash(it.dash[0] * K, { space: it.dash[1] * K }); else doc.undash();
        if (it.fill && it.c) doc.fillAndStroke(it.fill, it.c, "even-odd"); else if (it.fill) doc.fill(it.fill, "even-odd"); else doc.stroke(it.c);
    };
    for (const s of sheets) {
        doc.addPage({ size: [W * K, H * K], margin: 0 });
        for (const it of s.items) {
            if (it.t === "line") { doc.moveTo(X(it.x0), Y(it.y0)).lineTo(X(it.x1), Y(it.y1)); paint(it); }
            else if (it.t === "poly") {
                for (const l of it.loops) { l.forEach(([x, y], i) => (i ? doc.lineTo(X(x), Y(y)) : doc.moveTo(X(x), Y(y)))); if (it.close) doc.closePath(); }
                paint(it);
            } else if (it.t === "circle") { doc.circle(X(it.x), Y(it.y), it.r * K); paint(it); }
            else if (it.t === "arc") {
                const n = Math.max(2, Math.ceil(it.sweep / 15)), st = (it.sweep / n) * (Math.PI / 180), q = (4 / 3) * Math.tan(st / 4);
                let a = (it.a0 * Math.PI) / 180;
                const P = (x, y) => [X(it.x + it.r * x), Y(it.y + it.r * y)];
                doc.moveTo(...P(Math.cos(a), Math.sin(a)));
                for (let i = 0; i < n; i++, a += st) {
                    const b = a + st;
                    doc.bezierCurveTo(...P(Math.cos(a) - q * Math.sin(a), Math.sin(a) + q * Math.cos(a)), ...P(Math.cos(b) + q * Math.sin(b), Math.sin(b) - q * Math.cos(b)), ...P(Math.cos(b), Math.sin(b)));
                }
                paint(it);
            } else if (it.t === "text") {
                const size = it.h * PT;
                doc.save().translate(X(it.x), Y(it.y));
                if (it.rot) doc.rotate(-it.rot);
                doc.font(it.font).fontSize(size);
                const w = doc.widthOfString(it.s), dx = it.al === "c" ? -w / 2 : it.al === "r" ? -w : 0;
                if (it.bg) doc.rect(dx - 0.8, -it.h * K - 0.6, w + 1.6, it.h * K + 1.2).fill("#FFFFFF");
                doc.fillColor(it.c).text(it.s, dx, 0, { lineBreak: false, baseline: "alphabetic" }).restore();
            }
        }
    }
    doc.end();
    return done;
}
module.exports = { pdf };
