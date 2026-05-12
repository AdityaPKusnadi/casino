/**
 * Admin Routes - User management, analytics, game management
 */

const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

function createAdminRoutes(db, gameConfigs) {
  const router = express.Router();
  const users = db.collection('users');
  const transactions = db.collection('transactions');
  const sessions = db.collection('sessions');

  // All admin routes require authentication + admin role
  router.use(authMiddleware, adminMiddleware);

  /**
   * GET /api/admin/stats
   * Platform-wide statistics
   */
  router.get('/stats', (req, res) => {
    const allUsers = users.find({});
    const allTxns = transactions.find({});

    const totalUsers = allUsers.length;
    const totalTransactions = allTxns.length;
    const totalWagered = allTxns.reduce((sum, t) => sum + (t.betAmount || 0), 0);
    const totalPaid = allTxns.reduce((sum, t) => sum + (t.winAmount || 0), 0);
    const houseEdge = totalWagered > 0 ? ((totalWagered - totalPaid) / totalWagered * 100) : 0;

    // Game stats
    const gameStats = {};
    for (const gameId of Object.keys(gameConfigs)) {
      const gameTxns = allTxns.filter(t => t.gameId === gameId);
      const wagered = gameTxns.reduce((sum, t) => sum + (t.betAmount || 0), 0);
      const paid = gameTxns.reduce((sum, t) => sum + (t.winAmount || 0), 0);
      gameStats[gameId] = {
        name: gameConfigs[gameId].name,
        totalSpins: gameTxns.filter(t => t.type === 'spin').length,
        totalWagered: Math.round(wagered * 100) / 100,
        totalPaid: Math.round(paid * 100) / 100,
        actualRtp: wagered > 0 ? Math.round((paid / wagered) * 10000) / 100 : 0
      };
    }

    res.json({
      platform: {
        totalUsers,
        activeUsers: allUsers.filter(u => {
          const last = new Date(u.lastLogin);
          return (Date.now() - last.getTime()) < 24 * 60 * 60 * 1000;
        }).length,
        totalTransactions,
        totalWagered: Math.round(totalWagered * 100) / 100,
        totalPaid: Math.round(totalPaid * 100) / 100,
        houseProfit: Math.round((totalWagered - totalPaid) * 100) / 100,
        houseEdge: Math.round(houseEdge * 100) / 100
      },
      games: gameStats
    });
  });

  /**
   * GET /api/admin/users
   * List users with pagination
   */
  router.get('/users', (req, res) => {
    const { page = 1, limit = 20 } = req.query;
    const result = users.paginate({}, {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy: 'createdAt',
      sortDir: 1
    });

    result.items = result.items.map(u => ({
      id: u.id,
      username: u.username,
      displayName: u.displayName,
      balance: u.balance,
      role: u.role,
      stats: u.stats,
      createdAt: u.createdAt,
      lastLogin: u.lastLogin
    }));

    res.json(result);
  });

  /**
   * PUT /api/admin/users/:userId/balance
   * Adjust user balance
   */
  router.put('/users/:userId/balance', (req, res) => {
    const { amount, reason } = req.body;
    const user = users.findOne({ id: req.params.userId });

    if (!user) return res.status(404).json({ error: 'User not found' });
    if (typeof amount !== 'number') return res.status(400).json({ error: 'Amount must be a number' });

    const newBalance = Math.round((user.balance + amount) * 100) / 100;
    if (newBalance < 0) return res.status(400).json({ error: 'Cannot set negative balance' });

    users.update({ id: user.id }, { balance: newBalance });

    transactions.insert({
      id: require('uuid').v4(),
      userId: user.id,
      type: 'admin-adjustment',
      betAmount: 0,
      winAmount: amount,
      balanceBefore: user.balance,
      balanceAfter: newBalance,
      timestamp: new Date().toISOString(),
      details: { reason: reason || 'Admin adjustment', adminId: req.user.id }
    });

    res.json({ userId: user.id, previousBalance: user.balance, newBalance, adjustment: amount });
  });

  /**
   * GET /api/admin/transactions
   * List all transactions
   */
  router.get('/transactions', (req, res) => {
    const { page = 1, limit = 50, gameId, userId, type } = req.query;
    const query = {};
    if (gameId) query.gameId = gameId;
    if (userId) query.userId = userId;
    if (type) query.type = type;

    const result = transactions.paginate(query, {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy: 'timestamp',
      sortDir: 1
    });

    res.json(result);
  });

  return router;
}

module.exports = createAdminRoutes;
