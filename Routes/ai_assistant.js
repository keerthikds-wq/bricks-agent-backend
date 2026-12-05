const express = require('express');
const router  = express.Router();
const ctrl    = require('../Controller/ai_assistant');
const { verifyTokenwithAuthorization } = require('../Middleware');

// All AI routes require a valid JWT (any user type can use the assistant)
router.post('/chat',        verifyTokenwithAuthorization, ctrl.chat);
router.get('/usage',        verifyTokenwithAuthorization, ctrl.usage);
router.get('/suggestions',  verifyTokenwithAuthorization, ctrl.suggestions);

// Photo → entries and the voice site log: drafts only, checked in code, saved by the app on confirm
const attachRole = require('../Middleware/attachRole');
const siteTeam = (req, res, next) => (['builder', 'field_staff'].includes(req.user?.role)
    ? next() : res.status(403).json({ success: false, message: 'For builders and site staff.' }));
router.post('/read-bill', verifyTokenwithAuthorization, attachRole, siteTeam, require('../Controller/ai_read').readBill);
router.post('/voice-log', verifyTokenwithAuthorization, attachRole, siteTeam, require('../Controller/ai_voice').voiceLog);

// Which AI provider answers first and with which model — names only, never
// keys. Public so a deploy can be checked without signing in.
router.get('/health', (req, res) => res.json({ success: true, data: require('../Utils/aiProvider').status() }));

module.exports = router;
