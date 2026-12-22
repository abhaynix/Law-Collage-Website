const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { eq } = require('drizzle-orm');
const { db } = require('../config/db');
const { admins, adminSessions } = require('../db/schema');
const { verifyPassword } = require('../utils/password');
const { verifyToken, isAdmin, csrfOriginCheck } = require('../middleware/auth');
const {
  COOKIE_NAME,
  SESSION_TTL_MS,
  generateToken,
  hashToken,
  clearCookieOptions,
  sessionCookieOptions,
  readSessionToken,
} = require('../utils/adminSession');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
  message: { message: 'Too many login attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

// @route   POST /api/admin/login
// @desc    Login admin and start an HttpOnly cookie session
// @access  Public
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!isNonEmptyString(username) || !isNonEmptyString(password)) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Check if admin exists
    const [admin] = await db.select().from(admins).where(eq(admins.username, username)).limit(1);
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await verifyPassword(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create a DB-backed session; only the hash of the opaque token is stored
    const token = generateToken();
    await db.insert(adminSessions).values({
      tokenHash: hashToken(token),
      adminId: admin.id,
      role: admin.role,
      userAgent: (req.get('user-agent') || '').slice(0, 256) || undefined,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS),
    });

    res.cookie(COOKIE_NAME, token, sessionCookieOptions());
    res.set('Cache-Control', 'no-store');
    res.json({
      admin: {
        id: admin.id,
        username: admin.username,
        role: admin.role,
      },
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/admin/logout
// @desc    Delete the current session and clear the cookie
// @access  Public (idempotent)
router.post('/logout', csrfOriginCheck, async (req, res) => {
  try {
    const token = readSessionToken(req);
    if (token) {
      await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(token)));
    }
    res.clearCookie(COOKIE_NAME, clearCookieOptions());
    res.set('Cache-Control', 'no-store');
    res.json({ message: 'Logged out' });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Logout error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/me
// @desc    Return the admin for the current session
// @access  Private (admin)
router.get('/me', verifyToken, isAdmin, (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    admin: {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role,
    },
  });
});

module.exports = router;
