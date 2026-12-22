const { and, eq, gt } = require('drizzle-orm');
const { db } = require('../config/db');
const { admins, adminSessions } = require('../db/schema');
const {
  COOKIE_NAME,
  clearCookieOptions,
  hashToken,
  readSessionToken,
} = require('../utils/adminSession');
const { getAllowedOrigins } = require('../utils/allowedOrigins');

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const originFromReferer = (referer) => {
  try {
    return referer ? new URL(referer).origin : null;
  } catch {
    return null;
  }
};

// Lightweight CSRF defence for cookie-authenticated requests: state-changing requests must come from an allowed origin.
// Browsers always send Origin on POST/PUT/PATCH/DELETE; Referer is only a fallback when Origin is absent.
exports.csrfOriginCheck = (req, res, next) => {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }

  const source = req.get('origin') || originFromReferer(req.get('referer'));
  if (!source || !getAllowedOrigins().includes(source)) {
    return res.status(403).json({
      success: false,
      message: 'Invalid request origin.',
    });
  }

  return next();
};

const rejectUnauthenticated = (res, message, { clearCookie = false } = {}) => {
  if (clearCookie) {
    res.clearCookie(COOKIE_NAME, clearCookieOptions());
  }
  return res.status(401).json({ success: false, message });
};

const authenticateSession = async (req, res, next) => {
  try {
    if (!req.cookies || req.cookies[COOKIE_NAME] === undefined) {
      return rejectUnauthenticated(res, 'Access denied. No session.');
    }

    const token = readSessionToken(req);
    if (!token) {
      return rejectUnauthenticated(res, 'Invalid session.', { clearCookie: true });
    }

    // Always require expires_at > now: the hourly cleanup job is housekeeping, not the expiry check.
    const [session] = await db
      .select()
      .from(adminSessions)
      .where(and(eq(adminSessions.tokenHash, hashToken(token)), gt(adminSessions.expiresAt, new Date())))
      .limit(1);
    if (!session) {
      return rejectUnauthenticated(res, 'Session expired or invalid.', { clearCookie: true });
    }

    const [admin] = await db
      .select({ username: admins.username })
      .from(admins)
      .where(eq(admins.id, session.adminId))
      .limit(1);
    if (!admin) {
      await db.delete(adminSessions).where(eq(adminSessions.id, session.id));
      return rejectUnauthenticated(res, 'Session expired or invalid.', { clearCookie: true });
    }

    req.user = {
      id: session.adminId,
      role: session.role,
      sessionId: session.id,
      username: admin.username,
    };
    return next();
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Session verification error:', error.message);
    return res.status(503).json({
      success: false,
      message: 'Authentication is temporarily unavailable.',
    });
  }
};

// Verify the HttpOnly admin session cookie (and the request origin for state-changing methods).
exports.verifyToken = (req, res, next) => (
  exports.csrfOriginCheck(req, res, () => authenticateSession(req, res, next))
);

// Admin role check middleware
exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
};
