require("dotenv").config();
const { express, app, cors, connect, cookieParser, session, cloudinary } = require('./config');
const serverless = require('serverless-http');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

cloudinary.config({
    cloud_name: process.env.CLOUDANARY_CLOUD_NAME,
    api_key:    process.env.CLOUDANARY_API_KEY,
    api_secret: process.env.CLOUDANARY_API_SECRET,
});

// Render puts one proxy in front of the app: trust it, so req.ip is the phone's address, not
// the proxy's. Without this every user shared one rate-limit bucket (and secure cookies
// could not be set), and a few minutes of normal use gave everyone 429s.
app.set('trust proxy', 1);
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'token'],
}));
app.use(cookieParser());
app.use("/public", express.static("public"));

// The Wadi 3D viewer (vendor/wadi, MIT). Static and user-data-free: the app
// passes the design in with window.wadi.load, never a token. Its page needs
// inline scripts + handlers, blob workers and WebAssembly, so it gets its own
// content policy on this path only; the API keeps helmet's strict default.
app.use("/wadi", helmet({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "script-src": ["'self'", "'unsafe-inline'", "'wasm-unsafe-eval'", "blob:"],
            "script-src-attr": ["'unsafe-inline'"],
            "worker-src": ["'self'", "blob:"],
            "img-src": ["'self'", "data:", "blob:"],
            "connect-src": ["'self'", "blob:", "data:"],
            "style-src": ["'self'", "'unsafe-inline'"],
            "font-src": ["'self'", "data:"],
        },
    },
    crossOriginEmbedderPolicy: false,
}), express.static("vendor/wadi", { maxAge: "7d", index: "index.html" }));

// Our own 3D dollhouse viewer (viewer3d/, three.js, MIT). No inline scripts,
// no outside requests: script-src stays 'self', which also covers its one worker
// (dist/baker.js, the light solver, from this same folder). Inline style
// attributes are set from code (palette swatches), hence style-src-attr.
app.use("/viewer3d", helmet({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "script-src": ["'self'"],
            "style-src": ["'self'"],
            "style-src-attr": ["'unsafe-inline'"],
            "img-src": ["'self'", "data:", "blob:"],
            "connect-src": ["'self'"],
        },
    },
}), express.static("viewer3d/dist", {
    index: "index.html",
    // the page is always fresh; its assets carry a content hash (viewer3d/stamp.js) and keep for a month
    setHeaders: (res, file) => res.setHeader("Cache-Control", file.endsWith(".html") ? "no-cache" : "public, max-age=2592000, immutable"),
}));
// Shared designs (Controller/share): a page anyone with the link can open — no
// sign-in. Its own script and style only; pictures from here and Cloudinary; the
// 3D viewer framed from this same site.
const shareCtl = require("./Controller/share");
app.use("/d", rateLimit({ windowMs: 60 * 1000, max: 120, standardHeaders: true, legacyHeaders: false }), helmet({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "script-src": ["'self'"],
            "style-src": ["'self'"],
            "img-src": ["'self'", "data:", "https://res.cloudinary.com"],
            "frame-src": ["'self'"],
            "connect-src": ["'self'"],
        },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "no-referrer" },
}));
app.use("/d/_", express.static("share", { maxAge: "7d" }));
app.get("/d/:token", shareCtl.page);
// a stage's film for the owner, opened from WhatsApp (Controller/film_page)
app.get("/f/:token", require("./Controller/film_page").page);
app.get("/d/:token/scene.json", shareCtl.scene);
app.get("/d/:token/3d", shareCtl.house3d);
app.get("/d/:token/floor/:i.svg", shareCtl.floorSvg);
app.get("/d/:token/site.svg", shareCtl.siteSvg);
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '10mb' }));
// a site person's day link (/s/<token>): today's report from the phone's browser, no app,
// no sign-in (Controller/day_link). Own script and style only; photos posted as JSON.
const dayLinkCtl = require("./Controller/day_link");
app.use("/s", rateLimit({ windowMs: 60 * 1000, max: 60, standardHeaders: true, legacyHeaders: false }), helmet({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "script-src": ["'self'"],
            "style-src": ["'self'"],
            "img-src": ["'self'", "data:", "blob:", "https://res.cloudinary.com"],
            "connect-src": ["'self'"],
        },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "no-referrer" },
}));
app.use("/s/_", express.static("dayshare", { maxAge: "1d" }));
app.get("/s/:token", dayLinkCtl.page);
app.get("/s/:token/data.json", dayLinkCtl.data);
app.post("/s/:token/submit", dayLinkCtl.submit);
app.use(session({
    secret: process.env.SESSION_SECRET || 'change_me_in_production',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: process.env.NODE_ENV === 'production', httpOnly: true },
}));

// Per phone: opening a project fires 15–25 calls, so 200 a quarter-hour was hit by normal use.
// 1,500 (about 100 a minute) is roomy for a person and still stops a runaway script.
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1500,
    standardHeaders: true,
    legacyHeaders: false,
    message: { status: 429, message: 'Too many requests, please try again later.', error: true },
});
app.use('/api', limiter);

const authLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 20,
    message: { status: 429, message: 'Too many auth attempts, please try again in 10 minutes.', error: true },
});
app.use('/api/auth', authLimiter);
app.use('/api/admin/login', authLimiter);
app.use('/api/seller/login',  authLimiter);
app.use('/api/builder/login', authLimiter);
app.use('/api/masonry/login',  authLimiter);

// Connect DB, seed default data, real market data (no generated samples)
connect().then(async () => {
    require('./Utils/seedPackages')();
    await require('./Utils/marketDataScheduler').start();
    require('./Utils/todayScheduler').start();
}).catch(() => {
    setTimeout(async () => {
        require('./Utils/seedPackages')();
        await require('./Utils/marketDataScheduler').start();
    }, 3000);
});

// retry-safe writes: the app's offline outbox resends a save whose reply was lost (Utils/idempotency)
app.use('/api', require('./Utils/idempotency').middleware);
app.use('/api', require('./Routes/index'));

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Bricks Agent API',
        version: '2.0.0',
        status: 'running',
        timestamp: new Date().toISOString(),
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        status: err.status || 500,
        message: err.message || 'Internal Server Error',
        error: true,
    });
});

module.exports.handler = serverless(app);
module.exports.app = app;
