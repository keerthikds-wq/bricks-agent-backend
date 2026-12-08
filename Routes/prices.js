const express = require("express");
const router = express.Router();

const prices = require("../Controller/prices");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

/** What you pay: your rates, builders near you, the official index (Controller/prices). */
router.get("/", verifyTokenwithAuthorization, attachRole, prices.prices);

module.exports = router;
