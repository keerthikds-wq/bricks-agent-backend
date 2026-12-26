const express = require("express");
const router = express.Router();

const plans = require("../Controller/saved_plans");
const ai = require("../Controller/project_ai");
const edits = require("../Controller/entry_edits");
const shares = require("../Controller/share");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];
const Mine = [...Auth, plans.mine];

/** Plans for later — designs that belong to no site yet (Controller/saved_plans). */
router.get   ("/",                Auth, plans.list);
router.post  ("/",                Auth, plans.create);
router.patch ("/:sid",            Mine, plans.edit);
router.delete("/:sid",            Mine, plans.remove);
router.post  ("/:sid/restore",    Auth, plans.restore);
router.post  ("/:sid/use",        Mine, plans.use);

// the same drawing routes a site has (Routes/project.js), on the saved plan
router.get   ("/:sid/ai/artifacts",       Mine, ai.listArtifacts);
router.delete("/:sid/ai/artifacts/:aid",  Mine, edits.removeArtifact);
router.post  ("/:sid/ai/artifacts/:aid/restore", Mine, edits.restoreArtifact);
router.get   ("/:sid/ai/plot",            Mine, ai.plot);
router.post  ("/:sid/ai/site-plan",       Mine, ai.sitePlan);
router.post  ("/:sid/ai/floor-plan",      Mine, ai.floorPlan);
router.get   ("/:sid/ai/plan-sheet",      Mine, ai.planSheet);
router.get   ("/:sid/ai/plan-3d",         Mine, ai.plan3d);
router.get   ("/:sid/ai/plan-wadi",       Mine, ai.planWadi);
router.get   ("/:sid/ai/plan-quantities", Mine, ai.planQuantities);
router.get   ("/:sid/ai/plan-dollhouse",  Mine, ai.planDollhouse);
router.put   ("/:sid/ai/plan-preview",    Mine, shares.savePreview);
router.put   ("/:sid/elevation",          Mine, ai.setElevation);
router.put   ("/:sid/decor",              Mine, ai.setDecor);
router.post  ("/:sid/shares",             Mine, shares.create);
router.get   ("/:sid/shares",             Mine, shares.list);
router.delete("/:sid/shares/:shareId",    Mine, (req, res) => { req.params.sid = req.params.shareId; return shares.revoke(req, res); });
router.post  ("/:sid/view3d-link",        Mine, shares.selfLink);

module.exports = router;
