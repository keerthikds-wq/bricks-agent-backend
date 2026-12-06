const express = require("express");
const router = express.Router();

const book = require("../Controller/builder_book");
const { verifyTokenwithAuthorization } = require("../Middleware");
const attachRole = require("../Middleware/attachRole");

const Auth = [verifyTokenwithAuthorization, attachRole];

/** The caller's own numbers across their sites (Utils/builderBook). Site-level routes live in Routes/project.js. */
router.get("/", Auth, book.book);

module.exports = router;
