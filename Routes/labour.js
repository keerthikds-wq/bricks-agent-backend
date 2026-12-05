const express = require("express");
const router = express.Router();

const labour = require("../Controller/labour");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];

/** Labour money is the builder's: advances, settlements and contract rates. */
const builderOnly = (req, res, next) =>
    req.user?.role === "builder"
        ? next()
        : res.status(403).json({ success: false, message: "Only the builder can manage labour payments." });

router.get   ("/summary",                      Auth, builderOnly, labour.summary);
router.get   ("/workers/:wid/statement",       Auth, builderOnly, labour.statement);
router.post  ("/advance",                      Auth, builderOnly, labour.advance);
router.get   ("/settlement",                   Auth, builderOnly, labour.settlementPreview);
router.post  ("/settle",                       Auth, builderOnly, labour.settle);
router.delete("/payments/:id",                 Auth, builderOnly, labour.removePayment);

router.get   ("/contracts",                    Auth, builderOnly, labour.listContracts);
router.post  ("/contracts",                    Auth, builderOnly, labour.addContract);
router.patch ("/contracts/:id",                Auth, builderOnly, labour.updateContract);
router.post  ("/contracts/:id/measurements",   Auth, builderOnly, labour.addMeasurement);
router.delete("/measurements/:id",             Auth, builderOnly, labour.removeMeasurement);

module.exports = router;
