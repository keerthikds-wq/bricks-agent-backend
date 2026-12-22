const express = require("express");
const router = express.Router();
const usage = require("../Controller/usage");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

// usage counts — no content (Controller/usage)
router.post("/batch", verifyTokenwithAuthorization, attachRole, usage.batch);
router.get("/summary", verifyTokenwithAuthorization, usage.summary);

module.exports = router;
