const express = require("express");
const router = express.Router();

const prices = require("../Controller/prices");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

/** Is the official price index loaded on this server? Public, counts only (Utils/wpi). */
router.get("/health", async (req, res) => {
    try {
        res.json({ success: true, data: await require("../Utils/wpi").indexStatus() });
    } catch (e) {
        res.json({ success: false, message: "status unavailable" });
    }
});

/** What you pay: your rates, builders near you, the official index (Controller/prices). */
router.get("/", verifyTokenwithAuthorization, attachRole, prices.prices);

module.exports = router;
