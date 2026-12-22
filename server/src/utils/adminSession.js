const crypto = require('crypto');

const COOKIE_NAME = 'adminSession';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const TOKEN_PATTERN = /^[a-f0-9]{64}$/;

// Opaque session token: 32 random bytes, hex encoded. Only its SHA-256 hash is stored in the database.
const generateToken = () => crypto.randomBytes(32).toString('hex');
const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

const isSecureCookie = () => (
  process.env.COOKIE_SECURE
    ? process.env.COOKIE_SECURE === 'true'
    : process.env.NODE_ENV === 'production'
);

const clearCookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  secure: isSecureCookie(),
});

const sessionCookieOptions = () => ({
  ...clearCookieOptions(),
  maxAge: SESSION_TTL_MS,
});

// cookie-parser turns "j:"-prefixed cookies into objects, so only accept a plain 64-char hex string.
const readSessionToken = (req) => {
  const value = req.cookies && req.cookies[COOKIE_NAME];
  return typeof value === 'string' && TOKEN_PATTERN.test(value) ? value : null;
};

module.exports = {
  COOKIE_NAME,
  SESSION_TTL_MS,
  generateToken,
  hashToken,
  clearCookieOptions,
  sessionCookieOptions,
  readSessionToken,
};
