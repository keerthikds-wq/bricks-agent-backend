/**
 * Photos (and PDFs) sent from the phone as data URIs → Cloudinary URLs.
 * Shared by petty-cash bills, material delivery notes and measurements so the
 * size and type rules live in one place.
 */
const IMAGE_RE = /^data:image\/(jpeg|jpg|png|webp);base64,/;
const PDF_RE = /^data:application\/pdf;base64,/;
const MAX_CHARS = 8 * 1024 * 1024;   // ~6 MB decoded; JSON body limit is 10 MB

class UploadError extends Error {}

/** Check before any upload: throws UploadError with words a builder understands. */
function checkFiles(list, { max = 4, allowPdf = false } = {}) {
    if (list == null) return [];
    if (!Array.isArray(list)) throw new UploadError("photos must be a list");
    if (list.length > max) throw new UploadError(`At most ${max} photos`);
    for (const f of list) {
        const s = String(f || "");
        if (/^https:\/\//.test(s)) continue;   // already stored
        if (!(IMAGE_RE.test(s.slice(0, 40)) || (allowPdf && PDF_RE.test(s.slice(0, 40))))) {
            throw new UploadError(allowPdf ? "Send photos (JPEG, PNG, WebP) or a PDF" : "Send photos as JPEG, PNG or WebP");
        }
        if (s.length > MAX_CHARS) throw new UploadError("A file is too large — under 6 MB please");
    }
    return list.map(String);
}

/** Upload what isn't stored yet; returns https URLs in the same order. */
async function storeFiles(list, folder) {
    const out = [];
    for (const s of list || []) {
        if (/^https:\/\//.test(s)) { out.push(s); continue; }
        const { cloudinary } = require("../config");
        const up = await cloudinary.uploader.upload(s, { folder, resource_type: PDF_RE.test(s.slice(0, 40)) ? "raw" : "image" });
        out.push(up.secure_url);
    }
    return out;
}

module.exports = { checkFiles, storeFiles, UploadError };
