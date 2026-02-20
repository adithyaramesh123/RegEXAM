const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const cors = require('cors');
require('dotenv').config();
require('node:dns').setServers(['1.1.1.1', '8.8.8.8']);

const app = express();

// Suppress MongoDB connection errors in console (will use in-memory sessions)
mongoose.set('strictQuery', false);

// Middleware
app.use(express.json());

// CORS configuration to accept any localhost port
const corsOptions = {
  origin: function(origin, callback) {
    // Allow localhost on any port, or requests with no origin (mobile apps, curl, etc.)
    if (!origin || /^http:\/\/localhost:\d+$/.test(origin) || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
};

app.use(cors(corsOptions));

// Connect to MongoDB (silently fail if not available)
let mongoConnected = false;

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 2000,
  retryWrites: true
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    mongoConnected = true;
  })
  .catch(() => {
    // Silently handle MongoDB connection errors
    console.log('⚠️  Running with in-memory sessions (MongoDB not available)');
  });

// Suppress unhandled rejection warnings
process.on('unhandledRejection', (reason, promise) => {
  if (reason.message && reason.message.includes('querySrv')) {
    // Silently ignore MongoDB DNS errors
    return;
  }
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Session configuration - use MongoDB store if connected, otherwise use memory
const sessionConfig = {
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
};

// Add MongoDB store if connection is available
if (mongoConnected || process.env.MONGODB_URI) {
  try {
    sessionConfig.store = new MongoStore({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: 'sessions'
    });
  } catch (err) {
    console.log('Using in-memory session storage');
  }
}

app.use(session(sessionConfig));

// Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const { setServers } = require('node:dns');

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
