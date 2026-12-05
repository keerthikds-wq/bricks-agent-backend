const express = require("express");
const router = express.Router();
const billing = require("../Controller/billing");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];
const builderOnly = (req, res, next) =>
    req.user?.role === "builder" ? next() : res.status(403).json({ success: false, message: "Only the builder has a letterhead." });

// The letterhead on receipts and stage letters
router.get("/", Auth, builderOnly, billing.getProfile);
router.put("/", Auth, builderOnly, billing.setProfile);

module.exports = router;
