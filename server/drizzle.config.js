require('dotenv').config();
const { defineConfig } = require('drizzle-kit');

// Migrations should use the direct (unpooled) Neon connection; fall back to DATABASE_URL.
module.exports = defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.js',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DIRECT_URL || process.env.DATABASE_URL,
  },
});
