/**
 * Wallet Routes - Balance, deposits, withdrawals
 */

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { authMiddleware } = require('../middleware/auth');

function createWalletRoutes(db) {
  const router = express.Router();
  const users = db.collection('users');
  const transactions = db.collection('transactions');

  // All wallet routes require authentication
  router.use(authMiddleware);

  /**
   * GET /api/wallet/balance
   * Get current balance
   */
  router.get('/balance', (req, res) => {
    const user = users.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({
      balance: user.balance,
      currency: user.currency
    });
  });

  /**
   * GET /api/wallet/transactions
   * Get transaction history
   */
  router.get('/transactions', (req, res) => {
    const { page = 1, limit = 20, type } = req.query;
    const query = { userId: req.user.id };
    if (type) query.type = type;

    const result = transactions.paginate(query, {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy: 'timestamp',
      sortDir: 1
    });

    res.json(result);
  });

  /**
   * POST /api/wallet/deposit
   * Simulate a deposit (for demo/testing purposes)
   */
  router.post('/deposit', (req, res) => {
    const { amount } = req.body;

    if (!amount || amount <= 0 || amount > 100000) {
      return res.status(400).json({ error: 'Invalid amount (must be between 0 and 100,000)' });
    }

    const user = users.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const newBalance = Math.round((user.balance + amount) * 100) / 100;
    users.update({ id: user.id }, { balance: newBalance });

    const txn = {
      id: uuidv4(),
      userId: user.id,
      type: 'deposit',
      betAmount: 0,
      winAmount: amount,
      balanceBefore: user.balance,
      balanceAfter: newBalance,
      timestamp: new Date().toISOString(),
      details: { method: 'demo-deposit' }
    };
    transactions.insert(txn);

    res.json({
      transactionId: txn.id,
      amount,
      balance: newBalance
    });
  });

  /**
   * POST /api/wallet/withdraw
   * Simulate a withdrawal (for demo/testing purposes)
   */
  router.post('/withdraw', (req, res) => {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const user = users.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const newBalance = Math.round((user.balance - amount) * 100) / 100;
    users.update({ id: user.id }, { balance: newBalance });

    const txn = {
      id: uuidv4(),
      userId: user.id,
      type: 'withdrawal',
      betAmount: amount,
      winAmount: 0,
      balanceBefore: user.balance,
      balanceAfter: newBalance,
      timestamp: new Date().toISOString(),
      details: { method: 'demo-withdrawal' }
    };
    transactions.insert(txn);

    res.json({
      transactionId: txn.id,
      amount,
      balance: newBalance
    });
  });

  return router;
}

module.exports = createWalletRoutes;
