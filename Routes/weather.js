const express = require("express");
const router = express.Router();

/** Is weather working on this server? Public, names only — never a key (Controller/weather.js). */
router.get("/health", require("../Controller/weather").health);

module.exports = router;
