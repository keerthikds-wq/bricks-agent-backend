const express = require("express");
const router = express.Router();
const models = require("../Controller/models");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];

/** Model houses to walk through and make your own (Controller/models). */
router.get ("/",                          Auth, models.list);
router.get ("/:mid/ai/plan-dollhouse",    Auth, models.one, models.scene);
router.get ("/:mid/ai/plan-sheet",        Auth, models.one, models.sheet);
router.post("/:mid/use",                  Auth, models.one, models.use);

module.exports = router;
