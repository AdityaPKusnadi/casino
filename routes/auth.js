/**
 * Auth Routes - Registration, Login, Profile
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { authMiddleware } = require('../middleware/auth');

function createAuthRoutes(db) {
  const router = express.Router();
  const users = db.collection('users');

  /**
   * POST /api/auth/register
   * Register a new user
   */
  router.post('/register', async (req, res) => {
    try {
      const { username, password, email } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
      }

      if (username.length < 3 || username.length > 30) {
        return res.status(400).json({ error: 'Username must be 3-30 characters' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters' });
      }

      // Check if user exists
      const existing = users.findOne({ username: username.toLowerCase() });
      if (existing) {
        return res.status(409).json({ error: 'Username already taken' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      const defaultBalance = parseFloat(process.env.DEFAULT_BALANCE) || 10000;

      const user = {
        id: uuidv4(),
        username: username.toLowerCase(),
        displayName: username,
        email: email || null,
        password: hashedPassword,
        balance: defaultBalance,
        currency: process.env.CURRENCY || 'USD',
        role: 'player',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        stats: {
          totalBets: 0,
          totalWins: 0,
          totalWagered: 0,
          totalWon: 0,
          biggestWin: 0,
          gamesPlayed: {}
        }
      };

      users.insert(user);

      // Generate token
      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        process.env.JWT_SECRET || 'dev-secret',
        { expiresIn: '24h' }
      );

      res.status(201).json({
        token,
        user: {
          id: user.id,
          username: user.username,
          displayName: user.displayName,
          balance: user.balance,
          currency: user.currency,
          role: user.role
        }
      });
    } catch (err) {
      console.error('Register error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  /**
   * POST /api/auth/login
   * Login with username and password
   */
  router.post('/login', async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
      }

      const user = users.findOne({ username: username.toLowerCase() });
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Update last login
      users.update({ id: user.id }, { lastLogin: new Date().toISOString() });

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        process.env.JWT_SECRET || 'dev-secret',
        { expiresIn: '24h' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          displayName: user.displayName,
          balance: user.balance,
          currency: user.currency,
          role: user.role,
          stats: user.stats
        }
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  /**
   * GET /api/auth/profile
   * Get current user profile
   */
  router.get('/profile', authMiddleware, (req, res) => {
    const user = users.findOne({ id: req.user.id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      email: user.email,
      balance: user.balance,
      currency: user.currency,
      role: user.role,
      stats: user.stats,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin
    });
  });

  /**
   * POST /api/auth/demo
   * Create a demo session (no registration required)
   */
  router.post('/demo', (req, res) => {
    const demoId = `demo-${uuidv4().substring(0, 8)}`;
    const defaultBalance = parseFloat(process.env.DEFAULT_BALANCE) || 10000;

    const user = {
      id: demoId,
      username: demoId,
      displayName: `Demo Player`,
      balance: defaultBalance,
      currency: process.env.CURRENCY || 'USD',
      role: 'demo',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      stats: {
        totalBets: 0,
        totalWins: 0,
        totalWagered: 0,
        totalWon: 0,
        biggestWin: 0,
        gamesPlayed: {}
      }
    };

    users.insert(user);

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: '4h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        balance: user.balance,
        currency: user.currency,
        role: user.role
      }
    });
  });

  return router;
}

module.exports = createAuthRoutes;
