const { lt } = require('drizzle-orm');
const { db } = require('../config/db');
const { adminSessions } = require('../db/schema');

const ONE_HOUR_MS = 60 * 60 * 1000;

// Postgres has no TTL indexes, so expired sessions are removed by this job. Session lookups also
// check expires_at, so a late sweep never lets an expired session through.
const deleteExpiredSessions = async () => {
  try {
    const removed = await db.delete(adminSessions).where(lt(adminSessions.expiresAt, new Date())).returning({ id: adminSessions.id });
    if (removed.length > 0) console.log(`Removed ${removed.length} expired admin session(s).`);
  } catch (error) {
    console.error(`Expired session cleanup failed: ${error.message}`);
  }
};

// Runs once now (not awaited) and then hourly; the timer never keeps the process alive.
const startSessionCleanup = () => {
  deleteExpiredSessions();
  return setInterval(deleteExpiredSessions, ONE_HOUR_MS).unref();
};

module.exports = { deleteExpiredSessions, startSessionCleanup };
