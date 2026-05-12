/**
 * Game Routes - Game listing, spinning, free spins, gamble
 */

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const SlotEngine = require('../engine/SlotEngine');
const { authMiddleware, optionalAuth } = require('../middleware/auth');

function createGameRoutes(db, gameConfigs) {
  const router = express.Router();
  const users = db.collection('users');
  const transactions = db.collection('transactions');
  const sessions = db.collection('sessions');

  // Initialize slot engines for each game
  const engines = {};
  for (const [id, config] of Object.entries(gameConfigs)) {
    engines[id] = new SlotEngine(config);
  }

  /**
   * GET /api/games
   * List all available games
   */
  router.get('/', (req, res) => {
    const { category, provider, search } = req.query;
    let games = Object.values(gameConfigs).map(g => ({
      id: g.id,
      name: g.name,
      description: g.description,
      provider: g.provider,
      category: g.category,
      tags: g.tags,
      rows: g.rows,
      reelCount: g.reels.length,
      paylineCount: g.paylines.length,
      rtp: g.rtp,
      volatility: g.volatility,
      minBet: g.minBet,
      maxBet: g.maxBet,
      features: Object.keys(g.features || {}).filter(k => g.features[k]),
      theme: g.theme
    }));

    if (category) {
      games = games.filter(g => g.category === category);
    }
    if (provider) {
      games = games.filter(g => g.provider === provider);
    }
    if (search) {
      const s = search.toLowerCase();
      games = games.filter(g =>
        g.name.toLowerCase().includes(s) ||
        g.description.toLowerCase().includes(s) ||
        g.tags.some(t => t.includes(s))
      );
    }

    res.json({ games, total: games.length });
  });

  /**
   * GET /api/games/:gameId
   * Get detailed game info including paytable
   */
  router.get('/:gameId', (req, res) => {
    const engine = engines[req.params.gameId];
    if (!engine) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(engine.getGameInfo());
  });

  /**
   * POST /api/games/:gameId/spin
   * Perform a spin
   */
  router.post('/:gameId/spin', authMiddleware, (req, res) => {
    try {
      const { gameId } = req.params;
      const { betAmount, betLevel = 1, clientSeed } = req.body;

      const engine = engines[gameId];
      if (!engine) {
        return res.status(404).json({ error: 'Game not found' });
      }

      const config = gameConfigs[gameId];

      // Validate bet
      if (!betAmount || betAmount <= 0) {
        return res.status(400).json({ error: 'Invalid bet amount' });
      }

      const totalBet = betAmount * config.paylines.length * betLevel;

      if (betAmount < config.minBet) {
        return res.status(400).json({ error: `Minimum bet is ${config.minBet}` });
      }
      if (betAmount > config.maxBet) {
        return res.status(400).json({ error: `Maximum bet is ${config.maxBet}` });
      }

      // Check balance
      const user = users.findOne({ id: req.user.id });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (user.balance < totalBet) {
        return res.status(400).json({ error: 'Insufficient balance', balance: user.balance });
      }

      // Perform spin
      const result = engine.spin(betAmount, betLevel, {
        clientSeed: clientSeed || undefined
      });

      // Update balance
      const newBalance = Math.round((user.balance - totalBet + result.totalWin) * 100) / 100;
      users.update({ id: user.id }, {
        balance: newBalance,
        stats: {
          ...user.stats,
          totalBets: (user.stats.totalBets || 0) + 1,
          totalWins: (user.stats.totalWins || 0) + (result.totalWin > 0 ? 1 : 0),
          totalWagered: Math.round(((user.stats.totalWagered || 0) + totalBet) * 100) / 100,
          totalWon: Math.round(((user.stats.totalWon || 0) + result.totalWin) * 100) / 100,
          biggestWin: Math.max(user.stats.biggestWin || 0, result.totalWin),
          gamesPlayed: {
            ...user.stats.gamesPlayed,
            [gameId]: ((user.stats.gamesPlayed || {})[gameId] || 0) + 1
          }
        }
      });

      // Record transaction
      const txn = {
        id: uuidv4(),
        userId: user.id,
        gameId,
        type: 'spin',
        betAmount: totalBet,
        winAmount: result.totalWin,
        balanceBefore: user.balance,
        balanceAfter: newBalance,
        timestamp: new Date().toISOString(),
        details: {
          grid: result.grid,
          winningLines: result.winningLines.length,
          scatterCount: result.scatterResult.count,
          bonusTriggered: result.bonusTriggered
        }
      };
      transactions.insert(txn);

      // Check for free spins session to create
      let freeSpinsSession = null;
      if (result.scatterResult.freeSpinsAwarded > 0) {
        freeSpinsSession = {
          id: uuidv4(),
          userId: user.id,
          gameId,
          type: 'free-spins',
          spinsRemaining: result.scatterResult.freeSpinsAwarded,
          totalSpins: result.scatterResult.freeSpinsAwarded,
          betAmount,
          betLevel,
          totalWin: 0,
          status: 'active',
          createdAt: new Date().toISOString()
        };
        sessions.insert(freeSpinsSession);
      }

      res.json({
        ...result,
        balance: newBalance,
        transactionId: txn.id,
        freeSpinsSession: freeSpinsSession ? {
          sessionId: freeSpinsSession.id,
          spinsRemaining: freeSpinsSession.spinsRemaining,
          totalSpins: freeSpinsSession.totalSpins
        } : null
      });
    } catch (err) {
      console.error('Spin error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  /**
   * POST /api/games/:gameId/free-spin
   * Use a free spin from an active session
   */
  router.post('/:gameId/free-spin', authMiddleware, (req, res) => {
    try {
      const { gameId } = req.params;
      const { sessionId, clientSeed } = req.body;

      const engine = engines[gameId];
      if (!engine) {
        return res.status(404).json({ error: 'Game not found' });
      }

      // Find active session
      const session = sessions.findOne({ id: sessionId, userId: req.user.id, status: 'active' });
      if (!session) {
        return res.status(404).json({ error: 'No active free spins session found' });
      }

      if (session.spinsRemaining <= 0) {
        sessions.update({ id: sessionId }, { status: 'completed' });
        return res.status(400).json({ error: 'No free spins remaining' });
      }

      // Perform free spin (no bet deduction)
      const result = engine.spin(session.betAmount, session.betLevel, {
        clientSeed: clientSeed || undefined
      });

      // Apply free spin multiplier
      const config = gameConfigs[gameId];
      const multiplier = config.freeSpinMultiplier || 1;
      result.totalWin = Math.round(result.totalWin * multiplier * 100) / 100;

      // Update session
      const newSpinsRemaining = session.spinsRemaining - 1;
      let additionalSpins = 0;

      // Check for re-triggers
      if (result.scatterResult.freeSpinsAwarded > 0) {
        additionalSpins = result.scatterResult.freeSpinsAwarded;
      }

      sessions.update({ id: sessionId }, {
        spinsRemaining: newSpinsRemaining + additionalSpins,
        totalSpins: session.totalSpins + additionalSpins,
        totalWin: Math.round((session.totalWin + result.totalWin) * 100) / 100,
        status: (newSpinsRemaining + additionalSpins) <= 0 ? 'completed' : 'active'
      });

      // Update user balance with win
      const user = users.findOne({ id: req.user.id });
      if (result.totalWin > 0) {
        const newBalance = Math.round((user.balance + result.totalWin) * 100) / 100;
        users.update({ id: user.id }, {
          balance: newBalance,
          stats: {
            ...user.stats,
            totalWins: (user.stats.totalWins || 0) + 1,
            totalWon: Math.round(((user.stats.totalWon || 0) + result.totalWin) * 100) / 100,
            biggestWin: Math.max(user.stats.biggestWin || 0, result.totalWin)
          }
        });
      }

      // Record transaction
      transactions.insert({
        id: uuidv4(),
        userId: user.id,
        gameId,
        type: 'free-spin',
        sessionId,
        betAmount: 0,
        winAmount: result.totalWin,
        balanceBefore: user.balance,
        balanceAfter: user.balance + result.totalWin,
        timestamp: new Date().toISOString()
      });

      const updatedSession = sessions.findOne({ id: sessionId });

      res.json({
        ...result,
        freeSpinMultiplier: multiplier,
        balance: user.balance + result.totalWin,
        session: {
          sessionId: updatedSession.id,
          spinsRemaining: updatedSession.spinsRemaining,
          totalSpins: updatedSession.totalSpins,
          totalWin: updatedSession.totalWin,
          status: updatedSession.status,
          retriggered: additionalSpins > 0,
          additionalSpins
        }
      });
    } catch (err) {
      console.error('Free spin error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  /**
   * POST /api/games/:gameId/gamble
   * Double or nothing gamble feature
   */
  router.post('/:gameId/gamble', authMiddleware, (req, res) => {
    try {
      const { gameId } = req.params;
      const { amount, choice } = req.body; // choice: 'red' or 'black'

      if (!amount || amount <= 0) {
        return res.status(400).json({ error: 'Invalid amount' });
      }
      if (!['red', 'black'].includes(choice)) {
        return res.status(400).json({ error: 'Choice must be "red" or "black"' });
      }

      const config = gameConfigs[gameId];
      if (!config || !config.features?.gambleFeature) {
        return res.status(400).json({ error: 'Gamble feature not available for this game' });
      }

      const user = users.findOne({ id: req.user.id });
      if (!user || user.balance < amount) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      // Gamble logic - pick a card
      const crypto = require('crypto');
      const cards = [
        { suit: 'hearts', color: 'red' },
        { suit: 'diamonds', color: 'red' },
        { suit: 'clubs', color: 'black' },
        { suit: 'spades', color: 'black' }
      ];
      const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

      const randomIndex = crypto.randomBytes(4).readUInt32BE(0);
      const cardIndex = randomIndex % 4;
      const valueIndex = (randomIndex >> 2) % 13;
      const card = { ...cards[cardIndex], value: values[valueIndex] };

      const won = card.color === choice;
      const winAmount = won ? amount : 0;
      const newBalance = Math.round((user.balance + (won ? amount : -amount)) * 100) / 100;

      users.update({ id: user.id }, { balance: newBalance });

      transactions.insert({
        id: uuidv4(),
        userId: user.id,
        gameId,
        type: 'gamble',
        betAmount: amount,
        winAmount,
        balanceBefore: user.balance,
        balanceAfter: newBalance,
        timestamp: new Date().toISOString(),
        details: { choice, card, won }
      });

      res.json({
        won,
        card,
        choice,
        amount: won ? amount * 2 : 0,
        balance: newBalance
      });
    } catch (err) {
      console.error('Gamble error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  /**
   * GET /api/games/:gameId/history
   * Get spin history for a game
   */
  router.get('/:gameId/history', authMiddleware, (req, res) => {
    const { page = 1, limit = 20 } = req.query;
    const result = transactions.paginate(
      { userId: req.user.id, gameId: req.params.gameId },
      { page: parseInt(page), limit: parseInt(limit), sortBy: 'timestamp', sortDir: 1 }
    );
    res.json(result);
  });

  return router;
}

module.exports = createGameRoutes;
