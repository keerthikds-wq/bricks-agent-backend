const express = require("express");
const router = express.Router();

const cash = require("../Controller/petty_cash");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];

/**
 * Cash with staff. The builder and the person holding the float use the same
 * routes; Controller/petty_cash checks who may do what on each float
 * (only the builder gives, takes back and reviews; the holder spends).
 */
const team = (req, res, next) =>
    ["builder", "field_staff"].includes(req.user?.role)
        ? next()
        : res.status(403).json({ success: false, message: "Cash with staff is for the builder and the site team." });

router.get   ("/floats",             Auth, team, cash.list);
router.post  ("/floats",             Auth, team, cash.create);
router.get   ("/floats/:id",         Auth, team, cash.statement);
router.post  ("/floats/:id/give",    Auth, team, cash.give);
router.post  ("/floats/:id/return",  Auth, team, cash.giveBack);
router.post  ("/floats/:id/spend",   Auth, team, cash.spend);
router.post  ("/floats/:id/count",   Auth, team, cash.count);
router.patch ("/moves/:mid/review",  Auth, team, cash.review);
router.delete("/moves/:mid",         Auth, team, cash.remove);
// change a spend or a hand-over, and Undo a removal (Controller/entry_edits_more)
const more = require("../Controller/entry_edits_more");
router.patch ("/moves/:mid",         Auth, team, more.editCashMove);
router.post  ("/moves/:mid/restore", Auth, team, more.restoreCashMove);

module.exports = router;
