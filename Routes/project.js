const express = require("express");
const router  = express.Router();

const ctrl     = require("../Controller/project");
const collab   = require("../Controller/project_collab");
const workflow = require("../Controller/project_workflow");
const ai       = require("../Controller/project_ai");
const ledger   = require("../Controller/ledger");
const memory   = require("../Controller/memory");
const intel    = require("../Controller/intelligence");
const attendance = require("../Controller/attendance");
const cashflow   = require("../Controller/cashflow");
const checks     = require("../Controller/site_checks");

const { verifyTokenwithAuthorization } = require("../Middleware");
const { projectAccess, requireCapability } = require("../Middleware/projectAccess");
const { requireActivePlan } = require("../Utils/subscription");
const attachRole = require("../Middleware/attachRole");

// attachRole is not optional: login tokens carry no `role` claim, and every
// role-shaped response below depends on one. See Middleware/attachRole.js.
const Auth = [verifyTokenwithAuthorization, attachRole];

/**
 * Project routes — the builder-centric core.
 *
 * Every :pid route goes through projectAccess(...), which resolves the
 * caller's role ON THAT PROJECT and rejects anyone unlinked. Controllers never
 * re-check ownership.
 */

/* ── Invites (must precede /:pid so "invite" isn't parsed as an id) ────── */
router.get ("/invite/:token",              ctrl.inviteInfo);                 // public preview
router.post("/invite/:token/accept", Auth, ctrl.acceptInvite);

/* ── Collections ──────────────────────────────────────────────────────── */
router.get ("/dashboard", Auth, ctrl.dashboard);
router.get ("/site-context", Auth, require("../Controller/site_context").siteContext);
const life = require("../Controller/project_life");
router.get ("/deleted",   Auth, life.deleted);
router.get ("/",          Auth, ctrl.listProjects);
router.post("/",          Auth, requireActivePlan("create_project"), ctrl.createProject);

/* ── Single project ───────────────────────────────────────────────────── */
router.get   ("/:pid",              Auth, projectAccess("any"),     ctrl.getProject);
router.patch ("/:pid",              Auth, projectAccess("builder"), ctrl.updateProject);
router.delete("/:pid",              Auth, projectAccess("builder"), life.remove);
router.get   ("/:pid/contents",     Auth, projectAccess("builder"), life.contents);
router.post  ("/:pid/archive",      Auth, projectAccess("builder"), life.archive);
router.post  ("/:pid/unarchive",    Auth, projectAccess("builder"), life.unarchive);
router.post  ("/:pid/restore",      Auth, life.restore);
router.post  ("/:pid/reset",        Auth, projectAccess("builder"), ctrl.resetProject);
router.put   ("/:pid/phase/:index", Auth, projectAccess("builder", "field_staff"),
                                          requireCapability("can_log_progress"), ctrl.updatePhase);

/* ── Workflow ─────────────────────────────────────────────────────────── */
// ── Site inspections: stage checklists, curing, cube tests ──────────────────
// Everyone on the project can read them (an owner seeing that the cover was
// checked is the point); the builder and site staff write them.
const checkWriters = projectAccess("builder", "field_staff");
router.get  ("/:pid/checks",                       Auth, projectAccess("any"), checks.overview);
router.get  ("/:pid/checks/templates/:key",        Auth, projectAccess("any"), checks.template);
router.get  ("/:pid/checks/:cid",                  Auth, projectAccess("any"), checks.getRun);
router.post ("/:pid/checks",                       Auth, checkWriters, checks.startRun);
router.patch("/:pid/checks/:cid/items/:key",       Auth, checkWriters, checks.answerItem);
router.patch("/:pid/checks/:cid/complete",         Auth, checkWriters, checks.completeRun);
router.post ("/:pid/curing",                       Auth, checkWriters, checks.addCuring);
router.post ("/:pid/curing/:lid/water",            Auth, checkWriters, checks.markWatered);
router.post ("/:pid/curing/:lid/cubes",            Auth, checkWriters, checks.addCubes);

router.get("/:pid/workflow", Auth, projectAccess("any"), workflow.getWorkflow);
router.patch("/:pid/workflow/:key", Auth, projectAccess("builder"), workflow.setStep);

// Getting paid by the owner: plan, raise, reminders, receipts, the bank's stage letter
const billing = require("../Controller/billing");
router.get ("/:pid/payment-plan",                 Auth, projectAccess("builder", "client"), requireCapability("can_view_finance"), billing.getPlan);
router.put ("/:pid/payment-plan",                 Auth, projectAccess("builder"), billing.setPlan);
router.post("/:pid/payments/:payId/raise",        Auth, projectAccess("builder"), billing.raiseNow);
router.get ("/:pid/payments/:payId/reminder",     Auth, projectAccess("builder"), billing.reminder);
router.post("/:pid/payments/:payId/check-stage",  Auth, projectAccess("builder"), require("../Controller/ai_stage").check);
router.get ("/:pid/payments/:payId/receipt",      Auth, projectAccess("builder", "client"), requireCapability("can_view_finance"), billing.receipt);
router.get ("/:pid/stage-letter",                 Auth, projectAccess("builder", "client"), requireCapability("can_view_finance"), billing.stageLetter);
router.put ("/:pid/bank",                         Auth, projectAccess("builder", "client"), billing.setBank);

// Site material stock: received, used (checked against the work), moved, wasted
const mat = require("../Controller/site_materials");
const siteCrew = projectAccess("builder", "field_staff");
router.get   ("/:pid/materials",            Auth, siteCrew, mat.overview);
router.post  ("/:pid/materials/receive",    Auth, siteCrew, mat.receive);
router.post  ("/:pid/materials/use",        Auth, siteCrew, mat.use);
router.post  ("/:pid/materials/estimate",   Auth, siteCrew, mat.estimate);
router.post  ("/:pid/materials/move",       Auth, projectAccess("builder"), mat.move);
router.post  ("/:pid/materials/adjust",     Auth, siteCrew, mat.adjust);
router.delete("/:pid/materials/moves/:mid", Auth, projectAccess("builder"), mat.remove);

// Bringing a site that was already under way into the app (Controller/catch_up.js)
const catchUp = require("../Controller/catch_up");
router.get   ("/:pid/catch-up",      Auth, projectAccess("builder"), catchUp.status);
router.post  ("/:pid/catch-up",      Auth, projectAccess("builder"), catchUp.record);
router.delete("/:pid/catch-up/:cid", Auth, projectAccess("builder"), catchUp.undo);

/* ── Memory & Intelligence ────────────────────────────────────────────── */
// Anyone on the project can read its timeline: a client asking "when was the
// staircase changed" deserves the same answer as the builder. Money inside the
// stream is already filtered by the ledger's own rules.
router.get("/:pid/memory", Auth, projectAccess("any"), memory.projectMemory);
router.get("/:pid/health", Auth, projectAccess("any"), intel.projectHealth);

/* ── Members ──────────────────────────────────────────────────────────── */
router.get   ("/:pid/members",           Auth, projectAccess("any"),     ctrl.listMembers);
router.post  ("/:pid/invite",            Auth, projectAccess("builder"), ctrl.createInvite);
router.patch ("/:pid/members/:memberId", Auth, projectAccess("builder"), ctrl.updateMember);
router.delete("/:pid/members/:memberId", Auth, projectAccess("builder"), ctrl.removeMember);
router.post  ("/:pid/members/:memberId/restore", Auth, projectAccess("builder"), ctrl.restoreMember);

/* ── Feed ─────────────────────────────────────────────────────────────── */
router.get ("/:pid/updates", Auth, projectAccess("any"), collab.listUpdates);
router.post("/:pid/updates", Auth, projectAccess("builder", "field_staff"),
                                   requireCapability("can_log_progress"), collab.addUpdate);

/* ── Stages: the site's one stage list (Controller/stages) ────────────── */
const stages = require("../Controller/stages");
router.get   ("/:pid/stages",          Auth, projectAccess("any"),     stages.list);
// inside a stage, and the day around it (Controller/stage_work)
const stageWork = require("../Controller/stage_work");
router.get   ("/:pid/stages/board",            Auth, projectAccess("builder", "field_staff"), stageWork.board);
router.get   ("/:pid/stages/today",            Auth, projectAccess("builder", "field_staff"), stageWork.today);
router.get   ("/:pid/stages/runway",           Auth, projectAccess("any"), stageWork.runway);
router.get   ("/:pid/stages/:key/work",        Auth, projectAccess("builder", "field_staff"), stageWork.work);
router.patch ("/:pid/stages/:key/steps/:step", Auth, projectAccess("builder", "field_staff"),
                                               requireCapability("can_log_progress"), stageWork.tick);
router.patch ("/:pid/stages/:key/plan",        Auth, projectAccess("builder", "field_staff"),
                                               requireCapability("can_log_progress"), stageWork.plan);
router.get   ("/:pid/stages/:key/story",       Auth, projectAccess("any"), stageWork.story);
router.post  ("/:pid/stages/:key/film-link",   Auth, projectAccess("builder"), stageWork.filmLink);
router.post  ("/:pid/stages",          Auth, projectAccess("builder"), stages.add);
router.post  ("/:pid/stages/restore",  Auth, projectAccess("builder"), stages.restore);
router.post  ("/:pid/stages/replan",   Auth, projectAccess("builder"), stages.replan);
router.put   ("/:pid/stages/order",    Auth, projectAccess("builder"), stages.reorder);
router.patch ("/:pid/stages/:key",     Auth, projectAccess("builder", "field_staff"),
                                             requireCapability("can_log_progress"), stages.update);
router.delete("/:pid/stages/:key",     Auth, projectAccess("builder"), stages.remove);

/* ── Milestones ───────────────────────────────────────────────────────── */
router.get  ("/:pid/milestones",             Auth, projectAccess("any"),     collab.listMilestones);
router.post ("/:pid/milestones",             Auth, projectAccess("builder"), collab.addMilestone);
// every entry can be edited and deleted, with history and Undo (Controller/entry_edits)
const edits = require("../Controller/entry_edits");
const editors = [Auth, projectAccess("builder", "field_staff")];
router.patch ("/:pid/updates/:uid",           ...editors, edits.editUpdate);
router.delete("/:pid/updates/:uid",           ...editors, edits.removeUpdate);
router.post  ("/:pid/updates/:uid/restore",   ...editors, edits.restoreUpdate);
router.patch ("/:pid/daily-logs/:lid",        ...editors, edits.editLog);
router.delete("/:pid/daily-logs/:lid",        ...editors, edits.removeLog);
router.post  ("/:pid/daily-logs/:lid/restore",...editors, edits.restoreLog);
router.patch ("/:pid/payments/:payId",        Auth, projectAccess("builder"), edits.editPayment);
router.delete("/:pid/payments/:payId",        Auth, projectAccess("builder"), edits.removePayment);
router.post  ("/:pid/payments/:payId/restore",Auth, projectAccess("builder"), edits.restorePayment);
router.patch ("/:pid/ledger/:entryId",        Auth, projectAccess("builder"), edits.editEntry);
router.delete("/:pid/ledger/:entryId",        Auth, projectAccess("builder"), edits.removeEntry);
router.post  ("/:pid/ledger/:entryId/restore",Auth, projectAccess("builder"), edits.restoreEntry);
router.patch ("/:pid/materials/moves/:mid",   ...editors, edits.editMove);
router.post  ("/:pid/materials/moves/:mid/restore", ...editors, edits.restoreMove);
router.delete("/:pid/attendance/:date",       ...editors, edits.clearAttendanceDay);
router.post  ("/:pid/attendance/restore",     ...editors, edits.restoreAttendance);
router.delete("/:pid/ai/artifacts/:aid",      Auth, projectAccess("builder"), edits.removeArtifact);
const more = require("../Controller/entry_edits_more");
const anyone = [Auth, projectAccess("builder", "client", "field_staff")];
router.patch ("/:pid/approvals/:aid",         ...anyone, more.editApproval);
router.delete("/:pid/approvals/:aid",         ...anyone, more.withdrawApproval);
router.post  ("/:pid/approvals/:aid/restore", ...anyone, more.restoreApproval);
router.post  ("/:pid/approvals/:aid/reopen",  ...anyone, require("../Controller/people_edits").reopenApproval);
router.patch ("/:pid/documents/:docId",       ...editors, more.editDocument);
router.post  ("/:pid/documents/:docId/restore", Auth, projectAccess("builder"), more.restoreDocument);
router.delete("/:pid/checks/:cid",            ...editors, more.removeCheck);
router.post  ("/:pid/checks/:cid/restore",    ...editors, more.restoreCheck);
router.patch ("/:pid/curing/:lid",            ...editors, more.editCuring);
router.delete("/:pid/curing/:lid",            ...editors, more.removeCuring);
router.post  ("/:pid/curing/:lid/restore",    ...editors, more.restoreCuring);
router.patch ("/:pid/curing/:lid/cubes/:i",   ...editors, more.editCube);
router.delete("/:pid/curing/:lid/cubes/:i",   ...editors, more.removeCube);
router.post  ("/:pid/ai/artifacts/:aid/restore", Auth, projectAccess("builder"), edits.restoreArtifact);

router.patch("/:pid/milestones/:mid/toggle", Auth, projectAccess("builder", "field_staff"),
                                                   requireCapability("can_log_progress"), collab.toggleMilestone);

/* ── Payments (finance-gated) ─────────────────────────────────────────── */
router.get  ("/:pid/payments",                 Auth, projectAccess("builder", "client"),
                                                     requireCapability("can_view_finance"), collab.listPayments);
router.post ("/:pid/payments",                 Auth, projectAccess("builder"), collab.addPayment);
router.patch("/:pid/payments/:payId/mark-paid",Auth, projectAccess("builder"), collab.markPaid);

/* ── Ledger: every rupee in and out ───────────────────────────────────── */
// Builder and client only. Field staff post daily logs (which accrue wages)
// but must not see the commercial position — the same reason payments are
// scoped this way.
router.get  ("/:pid/ledger",         Auth, projectAccess("builder", "client"), ledger.listEntries);
router.get  ("/:pid/ledger/summary", Auth, projectAccess("builder", "client"), ledger.projectSummary);
router.post ("/:pid/ledger",         Auth, projectAccess("builder"),           ledger.addEntry);
router.post ("/:pid/ledger/reconcile", Auth, projectAccess("builder"),         ledger.reconcile);
router.patch("/:pid/ledger/:entryId/settle", Auth, projectAccess("builder"),   ledger.settleEntry);
router.patch("/:pid/ledger/:entryId/cancel", Auth, projectAccess("builder"),   ledger.cancelEntry);

router.get  ("/:pid/approvals",             Auth, projectAccess("any"), collab.listApprovals);
router.post ("/:pid/approvals",             Auth, projectAccess("builder", "client", "field_staff"), collab.createApproval);
router.patch("/:pid/approvals/:aid/decide", Auth, projectAccess("builder", "client", "field_staff"), collab.decideApproval);

/* ── Documents ────────────────────────────────────────────────────────── */
router.get   ("/:pid/documents",        Auth, projectAccess("any"),     collab.listDocuments);
router.post  ("/:pid/documents",        Auth, projectAccess("builder", "field_staff"), collab.addDocument);
router.delete("/:pid/documents/:docId", Auth, projectAccess("builder"), collab.deleteDocument);

/* ── Attendance ───────────────────────────────────────────────────────── */
// Marked by whoever runs the site — the same people who post daily logs, gated
// on the same capability. The SUMMARY is builder/client only: it names people
// and what they earned, which is payroll, not site information.
router.get ("/:pid/attendance",         Auth, projectAccess("builder", "field_staff"),
                                              requireCapability("can_log_progress"), attendance.getSheet);
router.post("/:pid/attendance",         Auth, projectAccess("builder", "field_staff"),
                                              requireCapability("can_log_progress"), attendance.markSheet);
router.get ("/:pid/attendance/summary", Auth, projectAccess("builder"), attendance.summary);

/* ── Invoice ──────────────────────────────────────────────────────────── */
// Builder and client: it is the client's own statement. Derived on read from
// the ledger, never stored — see cashflow.js.
router.get("/:pid/invoice", Auth, projectAccess("builder", "client"),
                                  requireCapability("can_view_finance"), cashflow.projectInvoice);

/* ── Close today: the one place a site's day is recorded (Controller/day_close) ── */
const dayClose = require("../Controller/day_close");
router.get ("/:pid/day/start", Auth, projectAccess("builder", "field_staff"),
                                     requireCapability("can_log_progress"), dayClose.start);
router.post("/:pid/day/close", Auth, projectAccess("builder", "field_staff"),
                                     requireCapability("can_log_progress"), dayClose.close);

/* ── Day links: site staff report the day without the app (Controller/day_link) ── */
const dayLink = require("../Controller/day_link");
router.post  ("/:pid/day-links",                 Auth, projectAccess("builder"), dayLink.create);
router.get   ("/:pid/day-links",                 Auth, projectAccess("builder"), dayLink.list);
router.delete("/:pid/day-links/:lid",            Auth, projectAccess("builder"), dayLink.revoke);
router.get   ("/:pid/day-drafts",                Auth, projectAccess("builder"), dayLink.drafts);
router.post  ("/:pid/day-drafts/:did/approve",   Auth, projectAccess("builder"), dayLink.approve);
router.post  ("/:pid/day-drafts/:did/reject",    Auth, projectAccess("builder"), dayLink.reject);

/* ── Daily logs ───────────────────────────────────────────────────────── */
router.get ("/:pid/daily-logs", Auth, projectAccess("any"), collab.listDailyLogs);
router.post("/:pid/daily-logs", Auth, projectAccess("builder", "field_staff"),
                                      requireCapability("can_log_progress"), collab.addDailyLog);

/* ── AI suite (builder drives; everyone can read the artifacts) ───────── */
// the builder's own numbers, and the estimate priced from them (Controller/builder_book)
const bookCtl = require("../Controller/builder_book");
router.get ("/:pid/book",             Auth, projectAccess("builder"), bookCtl.projectBook);
router.post("/:pid/estimate",         Auth, projectAccess("builder"), bookCtl.estimate);
router.post("/:pid/estimate/adopt",   Auth, projectAccess("builder"), bookCtl.adopt);
router.post("/:pid/estimate/unlock",  Auth, projectAccess("builder"), bookCtl.unlock);
router.get ("/:pid/insights",         Auth, projectAccess("builder"), bookCtl.insights);
router.get ("/:pid/profit",           Auth, projectAccess("builder"), require("../Controller/today").profit);
router.get ("/:pid/weather",          Auth, projectAccess("any"), require("../Controller/weather").weather);
router.get ("/:pid/ai/artifacts",     Auth, projectAccess("any"),     ai.listArtifacts);
router.post("/:pid/ai/quotation",     Auth, projectAccess("builder"), ai.quotation);
router.post("/:pid/ai/quotation/accept", Auth, projectAccess("builder"), ai.acceptQuotation);
router.post("/:pid/ai/site-analysis", Auth, projectAccess("builder", "field_staff"), ai.siteAnalysis);
router.post("/:pid/ai/inspection",    Auth, projectAccess("builder", "field_staff"), ai.inspection);
router.post("/:pid/ai/report",        Auth, projectAccess("builder"), ai.progressReport);
router.get ("/:pid/ai/plot",          Auth, projectAccess("any"),     ai.plot);
router.post("/:pid/ai/site-plan",     Auth, projectAccess("builder"), ai.sitePlan);
router.post("/:pid/ai/floor-plan",    Auth, projectAccess("builder"), ai.floorPlan);
router.get ("/:pid/ai/plan-sheet",    Auth, projectAccess("any"),     ai.planSheet);
router.get ("/:pid/ai/plan-3d",       Auth, projectAccess("any"),     ai.plan3d);
router.get ("/:pid/ai/plan-wadi",     Auth, projectAccess("any"),     ai.planWadi);
router.get ("/:pid/ai/plan-quantities", Auth, projectAccess("any"),   ai.planQuantities);
router.get ("/:pid/ai/plan-dollhouse",  Auth, projectAccess("any"),   ai.planDollhouse);
router.put ("/:pid/elevation",          Auth, projectAccess("builder"), ai.setElevation);
router.put ("/:pid/decor",              Auth, projectAccess("builder"), ai.setDecor);
// working drawings made from the floor plan (Controller/drawings, drawings/)
const drawings = require("../Controller/drawings");
router.get   ("/:pid/drawings",               Auth, projectAccess("builder", "client", "field_staff"), drawings.list);
router.get   ("/:pid/drawings/start",         Auth, projectAccess("builder"), drawings.start);
router.post  ("/:pid/drawings",               Auth, projectAccess("builder"), drawings.create);
router.get   ("/:pid/drawings/:did",          Auth, projectAccess("builder", "client", "field_staff"), drawings.get);
router.get   ("/:pid/drawings/:did/file/:kind", Auth, projectAccess("builder", "client", "field_staff"), drawings.file);
router.post  ("/:pid/drawings/:did/approve",  Auth, projectAccess("builder"), drawings.approve);
router.delete("/:pid/drawings/:did/approve",  Auth, projectAccess("builder"), drawings.unapprove);
router.post  ("/:pid/drawings/:did/use",      Auth, projectAccess("builder"), drawings.use);
router.delete("/:pid/drawings/:did/use",      Auth, projectAccess("builder"), drawings.unuse);
router.delete("/:pid/drawings/:did",          Auth, projectAccess("builder"), drawings.remove);
router.post  ("/:pid/drawings/:did/restore",  Auth, projectAccess("builder"), drawings.restore);
// sharing the design: a link for WhatsApp (Controller/share)
const shares = require("../Controller/share");
router.post  ("/:pid/shares",       Auth, projectAccess("builder"), shares.create);
router.get   ("/:pid/shares",       Auth, projectAccess("builder"), shares.list);
router.delete("/:pid/shares/:sid",  Auth, projectAccess("builder"), shares.revoke);
// the 3D house in a browser: your own private link (anyone on the project who can see the plan)
router.post  ("/:pid/view3d-link",  Auth, projectAccess("any"),     shares.selfLink);
router.put   ("/:pid/ai/plan-preview", Auth, projectAccess("builder"), shares.savePreview);

module.exports = router;
