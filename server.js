/**
 * Open Slots Platform - Main Server
 * 
 * A complete open-source slot game platform with:
 * - 6 fully configured slot games (Pragmatic & EGT style)
 * - Full REST API with authentication
 * - Provably fair game engine
 * - User management & wallet system
 * - Admin dashboard API
 * - Game history & statistics
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

const JsonDB = require('./engine/JsonDB');
const { loadGames } = require('./games');
const createAuthRoutes = require('./routes/auth');
const createGameRoutes = require('./routes/games');
const createWalletRoutes = require('./routes/wallet');
const createAdminRoutes = require('./routes/admin');

// Initialize database
const dbPath = process.env.DB_PATH || './data/casino.db.json';
const db = new JsonDB(path.resolve(dbPath));

// Load all game configurations
const gameConfigs = loadGames();
console.log(`Loaded ${Object.keys(gameConfigs).length} games:`, Object.keys(gameConfigs).join(', '));

// Create Express app
const app = express();

// Security & middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: { error: 'Too many requests, please try again later' }
});
app.use('/api/', limiter);

// API Routes
app.use('/api/auth', createAuthRoutes(db));
app.use('/api/games', createGameRoutes(db, gameConfigs));
app.use('/api/wallet', createWalletRoutes(db));
app.use('/api/admin', createAdminRoutes(db, gameConfigs));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '1.0.0',
    games: Object.keys(gameConfigs).length,
    uptime: process.uptime()
  });
});

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'Open Slots Platform API',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register a new user',
        'POST /api/auth/login': 'Login',
        'POST /api/auth/demo': 'Create demo session (no registration)',
        'GET /api/auth/profile': 'Get user profile (auth required)'
      },
      games: {
        'GET /api/games': 'List all games (optional: ?category=&search=)',
        'GET /api/games/:gameId': 'Get game details & paytable',
        'POST /api/games/:gameId/spin': 'Spin the reels (auth required)',
        'POST /api/games/:gameId/free-spin': 'Use free spin (auth required)',
        'POST /api/games/:gameId/gamble': 'Gamble feature (auth required)',
        'GET /api/games/:gameId/history': 'Spin history (auth required)'
      },
      wallet: {
        'GET /api/wallet/balance': 'Get balance (auth required)',
        'GET /api/wallet/transactions': 'Transaction history (auth required)',
        'POST /api/wallet/deposit': 'Demo deposit (auth required)',
        'POST /api/wallet/withdraw': 'Demo withdrawal (auth required)'
      },
      admin: {
        'GET /api/admin/stats': 'Platform statistics (admin only)',
        'GET /api/admin/users': 'List users (admin only)',
        'PUT /api/admin/users/:userId/balance': 'Adjust balance (admin only)',
        'GET /api/admin/transactions': 'All transactions (admin only)'
      },
      health: {
        'GET /api/health': 'Health check',
        'GET /api': 'This documentation'
      }
    }
  });
});

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// SPA fallback - serve index.html for non-API routes
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  } else {
    res.status(404).json({ error: 'Endpoint not found' });
  }
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = parseInt(process.env.PORT) || 3000;
const HOST = process.env.HOST || 'localhost';

app.listen(PORT, HOST, () => {
  console.log(`\n====================================`);
  console.log(`  Open Slots Platform v1.0.0`);
  console.log(`====================================`);
  console.log(`  Server:  http://${HOST}:${PORT}`);
  console.log(`  API:     http://${HOST}:${PORT}/api`);
  console.log(`  Games:   ${Object.keys(gameConfigs).length} loaded`);
  console.log(`====================================\n`);
});

module.exports = app;
