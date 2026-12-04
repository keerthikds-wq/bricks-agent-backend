const express = require('express');
const router  = express.Router();
const ctrl    = require('../Controller/ai_assistant');
const { verifyTokenwithAuthorization } = require('../Middleware');

// All AI routes require a valid JWT (any user type can use the assistant)
router.post('/chat',        verifyTokenwithAuthorization, ctrl.chat);
router.get('/usage',        verifyTokenwithAuthorization, ctrl.usage);
router.get('/suggestions',  verifyTokenwithAuthorization, ctrl.suggestions);

// Which AI provider answers first and with which model — names only, never
// keys. Public so a deploy can be checked without signing in.
router.get('/health', (req, res) => res.json({ success: true, data: require('../Utils/aiProvider').status() }));

module.exports = router;
