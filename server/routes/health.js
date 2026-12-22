const express = require('express');
const { sql } = require('drizzle-orm');
const { db } = require('../src/config/db');
const router = express.Router();

const startTime = Date.now();
const DB_PING_TIMEOUT_MS = 3000;

// SELECT 1 with a timeout, so a stalled database fails the health check instead of hanging it.
const pingDatabase = async () => {
  let timer;
  try {
    await Promise.race([
      db.execute(sql`SELECT 1`),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('database ping timed out')), DB_PING_TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};

router.get('/', async (req, res) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);
  const databaseUp = await pingDatabase();
  res.status(databaseUp ? 200 : 503).json({
    status: databaseUp ? 'ok' : 'degraded',
    uptime,
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    database: databaseUp ? 'up' : 'down',
  });
});

module.exports = router;
