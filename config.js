require("dotenv").config();
const express = require("express");
const fs = require('fs');
const path = require('path');
const later = require('./Utils/later');
// loaded when first used, so the server starts sooner for whoever is waiting (Utils/later)
const cloudinary = later(() => {
    const { v2 } = require('cloudinary');
    v2.config({
        cloud_name: process.env.CLOUDANARY_CLOUD_NAME,
        api_key:    process.env.CLOUDANARY_API_KEY,
        api_secret: process.env.CLOUDANARY_API_SECRET,
    });
    return v2;
});
const session = require('express-session');
const app = express();
const jwt = require('jsonwebtoken');
const connect = require("./db");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const md5 = require('md5');
const sg_mail = later(() => {
    const m = require('@sendgrid/mail');
    m.setApiKey(process.env.SENDGRID_API_KEY);
    return m;
});


module.exports = { express, app, cors, connect, cookieParser, sg_mail, md5, jwt, fs, path, session, cloudinary };
