/**
 * Just enough of an .xlsx reader to read the government's price-index sheet:
 * the first worksheet as rows of cell values (shared strings resolved).
 *
 * An .xlsx is a zip of XML files. Node can inflate the zip entries itself
 * (zlib), so this avoids a spreadsheet dependency for one table a month.
 * Not a general spreadsheet library: no formulas, styles, dates or merged cells.
 */
const zlib = require("zlib");

/** The files inside a zip, by name → Buffer (deflate and stored entries only). */
function unzip(buf) {
    // End of central directory: scan back from the end for its signature
    let eocd = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
        if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("not a zip file");
    const count = buf.readUInt16LE(eocd + 10);
    let p = buf.readUInt32LE(eocd + 16);
    const out = {};
    for (let n = 0; n < count; n++) {
        if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("bad zip directory");
        const method = buf.readUInt16LE(p + 10);
        const size = buf.readUInt32LE(p + 20);
        const nameLen = buf.readUInt16LE(p + 28), extraLen = buf.readUInt16LE(p + 30), commentLen = buf.readUInt16LE(p + 32);
        const local = buf.readUInt32LE(p + 42);
        const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
        const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
        const data = buf.subarray(start, start + size);
        if (method === 0) out[name] = data;
        else if (method === 8) out[name] = zlib.inflateRawSync(data);
        p += 46 + nameLen + extraLen + commentLen;
    }
    return out;
}

const unescape = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

/** Column letters → 0-based index ("A" → 0, "AU" → 46). */
const colIndex = (letters) => [...letters].reduce((n, ch) => n * 26 + (ch.charCodeAt(0) - 64), 0) - 1;

/** The first worksheet as an array of rows; each row an array of strings/numbers (gaps are null). */
function firstSheetRows(buf) {
    const files = unzip(buf);
    const ss = files["xl/sharedStrings.xml"] ? files["xl/sharedStrings.xml"].toString("utf8") : "";
    const strings = [...ss.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => unescape([...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((x) => x[1]).join("")));
    const sheetName = Object.keys(files).filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0];
    if (!sheetName) throw new Error("no worksheet");
    const xml = files[sheetName].toString("utf8");
    const rows = [];
    for (const r of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
        const row = [];
        for (const c of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
            const attrs = c[1];
            const ref = (attrs.match(/\br="([A-Z]+)\d+"/) || [])[1];
            if (!ref) continue;
            const v = c[2] ? (c[2].match(/<v>([^<]*)<\/v>/) || [])[1] : undefined;
            const inline = c[2] ? (c[2].match(/<is>[\s\S]*?<t[^>]*>([^<]*)<\/t>/) || [])[1] : undefined;
            const type = (attrs.match(/\bt="([^"]+)"/) || [])[1];
            let val = null;
            if (type === "s" && v !== undefined) val = strings[Number(v)];
            else if (type === "inlineStr" && inline !== undefined) val = unescape(inline);
            else if (type === "str" && v !== undefined) val = unescape(v);
            else if (v !== undefined) val = isFinite(Number(v)) ? Number(v) : v;
            row[colIndex(ref)] = val;
        }
        rows.push(Array.from(row, (x) => (x === undefined ? null : x)));
    }
    return rows;
}

module.exports = { unzip, firstSheetRows, colIndex };
