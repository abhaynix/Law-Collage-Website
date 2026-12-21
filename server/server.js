require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./src/config/db');
const adminAuthRoutes = require('./src/routes/adminAuth');
const announcementRoutes = require('./routes/announcements.routes');
const publicRouter = require('./src/route/public.route');
const healthRoutes = require('./routes/health');
const noticeRoutes = require('./src/routes/notices.routes');
const feeRoutes = require('./src/routes/fees.routes');
const mongoose = require('mongoose');
const { FeeCategory, DEFAULT_FEE_CATEGORIES } = require('./src/model/feeCategory.model');
const AdminSession = require('./src/models/AdminSession');
const { getAllowedOrigins } = require('./src/utils/allowedOrigins');

const app = express();

// Traefik and the Next.js /api proxy sit in front of Express: trust one hop so req.ip (and the
// login rate limiter) uses the real client address from X-Forwarded-For instead of the proxy container.
app.set('trust proxy', 1);

// Connect and seed the fixed fee categories before serving fee requests.
const initializeDatabase = async () => {
  await connectDB();
  if (mongoose.connection.readyState === 1) {
    await FeeCategory.init();
    await AdminSession.init(); // builds the unique tokenHash and TTL expiresAt indexes before serving
    await FeeCategory.bulkWrite(DEFAULT_FEE_CATEGORIES.map((fee) => ({
      updateOne: { filter: { key: fee.key }, update: { $set: fee }, upsert: true },
    })));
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
      mongoose.connection.close(false).then(() => {
        console.log('MongoDB connection closed.');
        process.exit(0);
      });
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
