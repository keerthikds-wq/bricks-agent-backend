const express = require("express");
const router = express.Router();

const today = require("../Controller/today");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];

/** The builder's daily brief across their sites (Utils/today). */
router.get("/", Auth, today.today);
/** The morning push, for an outside cron on a host that sleeps (Utils/todayScheduler). */
router.post("/morning-run", today.morningRun);

module.exports = router;
