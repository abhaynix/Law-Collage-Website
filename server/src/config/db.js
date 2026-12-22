require('dotenv').config();
const { Pool } = require('pg');
const { drizzle } = require('drizzle-orm/node-postgres');
const schema = require('../db/schema');

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

// SSL is on for Neon and any other non-local host. Use `?sslmode=disable` in the URL to opt out
// (for example a Postgres container on the Docker network); the URL setting takes precedence.
const buildSslConfig = (connectionString) => {
  if (!connectionString) return false;
  try {
    const url = new URL(connectionString);
    if (url.searchParams.get('sslmode') === 'disable') return false;
    return LOCAL_HOSTS.has(url.hostname) ? false : { rejectUnauthorized: true };
  } catch {
    return false;
  }
};

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: buildSslConfig(connectionString),
  max: Number(process.env.DB_POOL_MAX) || 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000, // leaves room for a Neon compute waking from idle
});

// An error on an idle client must not crash the process.
pool.on('error', (error) => {
  console.error(`Postgres pool error: ${error.message}`);
});

const db = drizzle(pool, { schema });

// Resolves true when connected, false when running without a database (development only).
const connectDB = async () => {
  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        'DATABASE_URL is not defined; starting in development without Postgres. Database-backed routes will be unavailable.'
      );
      return false;
    }
    console.error('FATAL: DATABASE_URL is not defined. Set DATABASE_URL (Neon pooled connection string) in the environment.');
    console.error('Example: DATABASE_URL=postgresql://user:password@ep-xxxx-pooler.region.aws.neon.tech/dbname?sslmode=verify-full');
    process.exit(1);
  }
  try {
    const client = await pool.connect();
    try {
      await client.query('SELECT 1');
    } finally {
      client.release();
    }
    const { hostname } = new URL(process.env.DATABASE_URL);
    console.log(`Postgres connected: ${hostname}`);
    return true;
  } catch (error) {
    console.error(`Postgres connection failed: ${error.message}`);
    process.exit(1);
  }
};

let disconnected = false;
const disconnectDB = async () => {
  if (disconnected) return;
  disconnected = true;
  await pool.end();
};

module.exports = { db, pool, connectDB, disconnectDB };
