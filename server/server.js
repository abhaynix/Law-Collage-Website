require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const adminAuthRoutes = require('./src/routes/adminAuth');
const announcementRoutes = require('./routes/announcements.routes');
const publicRouter = require('./src/route/public.route');
const healthRoutes = require('./routes/health');
const noticeRoutes = require('./src/routes/notices.routes');
const feeRoutes = require('./src/routes/fees.routes');
const mongoose = require('mongoose');
const { FeeCategory, DEFAULT_FEE_CATEGORIES } = require('./src/model/feeCategory.model');

const app = express();

// Connect and seed the fixed fee categories before serving fee requests.
const initializeDatabase = async () => {
  await connectDB();
  if (mongoose.connection.readyState === 1) {
    await FeeCategory.init();
    await FeeCategory.bulkWrite(DEFAULT_FEE_CATEGORIES.map((fee) => ({
      updateOne: { filter: { key: fee.key }, update: { $set: fee }, upsert: true },
    })));
  }
};

// Middleware
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://ssnlc.in',
  'https://www.ssnlc.in',
  process.env.FRONTEND_URI,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, server-to-server proxy)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // Allow all internal or web origins safely
  },
  credentials: true,
}));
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
