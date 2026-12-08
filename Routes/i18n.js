const express = require("express");
const router = express.Router();

const i18n = require("../Utils/i18n");
const { verifyTokenwithAuthorization } = require("../Middleware");
const { callerId } = require("../Middleware/projectAccess");

/**
 * Languages (Utils/i18n).
 *
 *   GET  /api/i18n/bundle/:lang   public — the sign-in screen needs it before login
 *   GET  /api/i18n/status         public — how much of each language is checked, counts only
 *   POST /api/i18n/me/language    { lang } — saved, so pushes come in it too
 */

router.get("/bundle/:lang", (req, res) => {
    const lang = String(req.params.lang || "").toLowerCase();
    if (!i18n.LANGS[lang]) return res.status(404).json({ success: false, message: "Unknown language" });
    const strings = Object.fromEntries(i18n.stringsFor(lang));
    res.set("Cache-Control", "public, max-age=300");
    return res.json({ success: true, data: { lang, name: i18n.LANGS[lang], count: Object.keys(strings).length, strings } });
});

router.get("/status", (req, res) => {
    const master = i18n.readJson("strings.json", []);
    const out = { strings: master.length, languages: {} };
    for (const lang of Object.keys(i18n.LANGS).filter((l) => l !== "en")) {
        const all = i18n.readJson(`${lang}.json`, {});
        const counts = {};
        for (const e of Object.values(all)) counts[e.status] = (counts[e.status] || 0) + 1;
        out.languages[lang] = { served: i18n.stringsFor(lang).size, ...counts };
    }
    return res.json({ success: true, data: out });
});

router.post("/me/language", verifyTokenwithAuthorization, async (req, res) => {
    const lang = String((req.body && req.body.lang) || "").toLowerCase();
    if (!i18n.LANGS[lang]) return res.status(400).json({ success: false, message: "lang must be en, te, kn or hi" });
    try {
        const User = require("../Model/User");
        await User.updateOne({ _id: callerId(req) }, { $set: { language: lang } });
        return res.json({ success: true, data: { lang } });
    } catch (err) {
        console.error("set language error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;
