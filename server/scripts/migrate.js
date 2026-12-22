// Applies the SQL migrations in ./drizzle using drizzle-orm's runtime migrator, so it works in the
// production image (which has no devDependencies / drizzle-kit). Uses the direct (unpooled) URL when set.
require('dotenv').config();
const path = require('path');
const { Pool } = require('pg');
const { drizzle } = require('drizzle-orm/node-postgres');
const { migrate } = require('drizzle-orm/node-postgres/migrator');

const run = async () => {
  const url = process.env.DIRECT_URL || process.env.DATABASE_URL;
  if (!url) {
    console.error('FATAL: DIRECT_URL or DATABASE_URL must be set');
    process.exit(1);
  }
  const isLocal = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(new URL(url).hostname);
  const pool = new Pool({ connectionString: url, ssl: isLocal ? false : { rejectUnauthorized: true } });
  try {
    await migrate(drizzle(pool), { migrationsFolder: path.join(__dirname, '..', 'drizzle') });
    console.log('Migrations applied.');
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

run();
