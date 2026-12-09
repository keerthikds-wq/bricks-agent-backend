const express  = require("express");
const router   = express.Router();
const ctrl     = require("../Controller/professional_notification");
const { builderAuth, masonryAuth, verifyTokenwithAuthorization } = require("../Utils");

// Anyone signed in reads their own list (every query is by their own id). It was builders and
// masons only — but the one sign-in everyone uses now doesn't carry isBuilder, so a builder
// opening "Other messages and broadcasts" got a 403, and the app signed them out.
const profAuth = verifyTokenwithAuthorization;

router.get(   "/me",                    profAuth, ctrl.getMyNotifications);
router.patch( "/mark-all-read",         profAuth, ctrl.markAllRead);
router.patch( "/read/:notificationid",  profAuth, ctrl.markOneRead);
router.delete("/:notificationid",       profAuth, ctrl.deleteNotification);

module.exports = router;
