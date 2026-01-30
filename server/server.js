require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const assessmentRoutes = require('./routes/assessment');
const aiRoutes = require('./routes/ai');
const streakRoutes = require('./routes/streak');
const chatRoutes = require('./routes/chat');
const exerciseRoutes = require('./routes/exercises');
const youtubeRoutes = require('./routes/youtube');
const contactRoutes = require('./routes/contact');
const userRoutes = require('./routes/user');

const app = express();

// Warn about missing critical env vars EARLY
if (!process.env.MONGO_URI) {
  console.error('❌ CRITICAL: MONGO_URI is not set in environment variables');
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error('❌ CRITICAL: JWT_SECRET is not set in environment variables');
  process.exit(1);
}

// Middleware
// CORS configuration - allow frontend to connect
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Health check before MongoDB connection
app.get('/health', (req, res) => {
  res.json({ status: 'starting', message: 'Server initializing...' });
});

// API health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: mongoConnected ? 'ok' : 'initializing' });
});

let mongoConnected = false;

// Connect to MongoDB
console.log('🔄 Connecting to MongoDB...');
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 10000,
})
.then(async () => {
  mongoConnected = true;
  console.log('✅ MongoDB connected successfully');
  
  // Create admin user if it doesn't exist
  try {
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');

    const adminEmail = 'admin123@gmail.com';
    const adminPassword = 'admin@123';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      const admin = new User({
        name: 'Admin',
        email: adminEmail,
        passwordHash,
        role: 'admin',
        streak: 0,
        lastLogin: new Date()
      });
      await admin.save();
      console.log('✅ Admin user created: admin123@gmail.com / admin@123');
    } else {
      console.log('✅ Admin user already exists');
    }

    // Fix any users with null enum values
    await User.updateMany(
      { $or: [{ gender: null }, { fitnessGoal: null }] },
      { $unset: { gender: "", fitnessGoal: "" } }
    );
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
  }
})
.catch(err => {
  console.error('❌ MongoDB connection failed:', err.message);
  console.error('Please check your MONGO_URI in .env file');
  console.error('Example: MONGO_URI=mongodb://localhost:27017/fitxcel');
  process.exit(1);
});

// Routes (only registered after middleware is set up)
// Add a middleware to check if MongoDB is ready
app.use((req, res, next) => {
  if (!mongoConnected && req.path !== '/health' && req.path !== '/api/health') {
    return res.status(503).json({ success: false, message: 'Database not ready yet' });
  }
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/streak', streakRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/exercise', exerciseRoutes);
console.log('✅ Routes registered: auth, admin, assessment, ai, streak, chat, exercise');
app.use('/api', youtubeRoutes);
console.log('✅ YouTube routes registered');
app.use('/api/contact', contactRoutes);
app.use('/api/user', userRoutes);
console.log('✅ All routes loaded successfully');

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err.message, err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

// Updated health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: mongoConnected ? 'ok' : 'initializing', 
    port: PORT, 
    mongodb: mongoConnected, 
    jwtConfigured: !!process.env.JWT_SECRET 
  });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`✅ Admin credentials: admin123@gmail.com / admin@123\n`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
  } else {
    console.error('❌ Server error:', err);
  }
  process.exit(1);
});

// Keep the process alive
process.on('exit', (code) => {
  console.log(`\n⚠️  Process exiting with code ${code}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit - keep server running
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  // Don't exit - keep server running
});

// Handle SIGINT gracefully
process.on('SIGINT', () => {
  console.log('\n⚠️  Server shutting down...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
  setTimeout(() => {
    console.error('❌ Forced shutdown');
    process.exit(1);
  }, 10000);
});

module.exports = server;
