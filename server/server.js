require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { sql } = require('drizzle-orm');
const { connectDB, disconnectDB, db } = require('./src/config/db');
const { feeCategories } = require('./src/db/schema');
const { startSessionCleanup } = require('./src/utils/sessionCleanup');
const { getPgErrorCode } = require('./src/utils/dbErrors');
const adminAuthRoutes = require('./src/routes/adminAuth');
const announcementRoutes = require('./routes/announcements.routes');
const publicRouter = require('./src/route/public.route');
const healthRoutes = require('./routes/health');
const noticeRoutes = require('./src/routes/notices.routes');
const feeRoutes = require('./src/routes/fees.routes');
const { getAllowedOrigins } = require('./src/utils/allowedOrigins');

const app = express();

// Traefik and the Next.js /api proxy sit in front of Express: trust one hop so req.ip (and the
// login rate limiter) uses the real client address from X-Forwarded-For instead of the proxy container.
app.set('trust proxy', 1);

const DEFAULT_FEE_CATEGORIES = [
  { key: 'development', name: 'Development Fees', amount: 2774, active: true },
  { key: 'tuition', name: 'Tuition Fees', amount: 27726, active: true },
];

// Idempotent: inserts the fixed fee categories and re-applies their name/amount/active on every start.
const seedFeeCategories = () => db
  .insert(feeCategories)
  .values(DEFAULT_FEE_CATEGORIES)
  .onConflictDoUpdate({
    target: feeCategories.key,
    set: {
      name: sql`excluded.name`,
      amount: sql`excluded.amount`,
      active: sql`excluded.active`,
    },
  });

let sessionCleanupTimer;

// Connect, seed the fixed fee categories, and start the expired-session sweep before serving requests.
const initializeDatabase = async () => {
  const connected = await connectDB();
  if (connected) {
    try {
      await seedFeeCategories();
    } catch (error) {
      if (getPgErrorCode(error) === '42P01') {
        throw new Error('Database tables are missing. Apply the migrations first: npm run db:migrate');
      }
      throw error;
    }
    sessionCleanupTimer = startSessionCleanup();
  }
};

// Middleware
if (process.env.NODE_ENV === 'production' && getAllowedOrigins().length === 0) {
  console.warn('FRONTEND_URI is not set; browser requests from any origin will be rejected.');
}

app.use(cors({
  origin: (origin, callback) => {
    // Requests without an Origin header (curl, server-to-server proxy, same-origin GETs) are not browser cross-origin requests.
    if (!origin || getAllowedOrigins().includes(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/admin', adminAuthRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api', publicRouter);

// JSON error handler: unique violations -> 409, client errors keep their status, everything else -> 500.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (getPgErrorCode(err) === '23505') {
    return res.status(409).json({ success: false, message: 'A record with these details already exists' });
  }
  const status = err.status || err.statusCode;
  if (status >= 400 && status < 500) {
    return res.status(status).json({ success: false, message: err.expose ? err.message : 'Bad request' });
  }
  console.error('Unhandled error:', err.message);
  return res.status(500).json({ success: false, message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

let serverInstance;

initializeDatabase().then(() => {
  serverInstance = app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
  });
}).catch((error) => {
  console.error(`Database initialization failed: ${error.message}`);
  process.exit(1);
});

// Graceful shutdown handling
const handleGracefulShutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  if (serverInstance) {
    serverInstance.close(() => {
      console.log('HTTP server closed.');
      clearInterval(sessionCleanupTimer);
      disconnectDB().then(() => {
        console.log('Postgres pool closed.');
        process.exit(0);
      }).catch(() => process.exit(1));
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
