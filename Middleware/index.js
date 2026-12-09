const jwt = require('jsonwebtoken');

/**
 * Core token extractor -- sets req.user and calls next().
 * Responds 401/403 if the token is missing or invalid.
 */
const auth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ status: 401, message: 'You are not authenticated.', error: true });
    }
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
    jwt.verify(token, process.env.SECRET, (err, user) => {
        if (err) {
            // 401, not 403: an expired or bad token means "sign in again"; 403 means "signed in, but not allowed"
            return res.status(401).json({ status: 401, message: 'Token is not valid.', error: true });
        }
        req.user = user;
        next();
    });
};

/** Requires a valid JWT (any role) */
const Auth = auth;

/** Requires the caller to be a Seller */
const sellerAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && req.user.isSeller) return next();
        return res.status(403).json({ status: 403, message: 'Access denied: Sellers only.', error: true });
    });
};

/** Requires the caller to be a User (buyer) */
const userAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && req.user.isUser) return next();
        return res.status(403).json({ status: 403, message: 'Access denied: Users only.', error: true });
    });
};

/** Requires the caller to be an Admin */
const adminAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && req.user.isAdmin) return next();
        return res.status(403).json({ status: 403, message: 'Access denied: Admins only.', error: true });
    });
};

/** Requires the caller to be a Masonry contractor */
const masonryAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && req.user.isMasonry) return next();
        return res.status(403).json({ status: 403, message: 'Access denied: Masonry contractors only.', error: true });
    });
};

/** Requires the caller to be a Builder */
const builderAuth = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && req.user.isBuilder) return next();
        return res.status(403).json({ status: 403, message: 'Access denied: Builders only.', error: true });
    });
};

/**
 * Requires the caller to be a material supplier.
 *
 * Accepts BOTH the merged role (`role === 'vendor'`) and the legacy
 * `isSeller` flag. Without this, a Seller migrated to a `user` row by
 * Utils/migrations/001_builder_centric.js could no longer quote on RFQs —
 * their new token carries `role: 'vendor'` but not `isSeller`, so the old
 * `sellerAuth` gate would 403 them out of their own business.
 */
/**
 * `vendorAuth` was removed. It gated routes for a logged-in supplier, but
 * suppliers do not use this app — the builder sends material requests over
 * WhatsApp and records the prices that come back. See Model/VendorLink.js and
 * Routes/rfq.js.
 */

/** Allows any authenticated role (including masonry and builder) */
const verifyTokenwithAuthorization = (req, res, next) => {
    auth(req, res, () => {
        if (req.user && (req.user.isAdmin || req.user.isSeller || req.user.isUser || req.user.isMasonry || req.user.isBuilder)) {
            return next();
        }
        return res.status(403).json({ status: 403, message: 'You are not authorized.', error: true });
    });
};

module.exports = { Auth, auth, adminAuth, sellerAuth, userAuth, masonryAuth, builderAuth, verifyTokenwithAuthorization };
