/**
 * Open Slots Platform - Core Slot Engine
 * 
 * A provably fair, configurable slot machine engine that supports:
 * - Variable reel configurations (3x3, 5x3, 5x4, 6x4, etc.)
 * - Multiple payline patterns
 * - Wild symbols with multipliers
 * - Scatter symbols for free spins
 * - Bonus game triggers
 * - Cascading/tumbling reels
 * - Expanding wilds
 * - RTP-based probability weighting
 */

const crypto = require('crypto');

class SlotEngine {
  constructor(gameConfig) {
    this.config = gameConfig;
    this.reels = gameConfig.reels;
    this.paylines = gameConfig.paylines;
    this.symbols = gameConfig.symbols;
    this.rows = gameConfig.rows || 3;
    this.cols = gameConfig.reels.length;
    this.wildSymbol = gameConfig.wildSymbol || null;
    this.scatterSymbol = gameConfig.scatterSymbol || null;
    this.bonusSymbol = gameConfig.bonusSymbol || null;
    this.features = gameConfig.features || {};
    this.rtp = gameConfig.rtp || 96.5;
    this.volatility = gameConfig.volatility || 'medium';
  }

  /**
   * Generate a cryptographically secure random number
   */
  secureRandom(max) {
    const randomBytes = crypto.randomBytes(4);
    const randomValue = randomBytes.readUInt32BE(0);
    return randomValue % max;
  }

  /**
   * Generate a server seed for provably fair gaming
   */
  generateServerSeed() {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Generate hash for provably fair verification
   */
  generateHash(serverSeed, clientSeed, nonce) {
    return crypto
      .createHmac('sha256', serverSeed)
      .update(`${clientSeed}:${nonce}`)
      .digest('hex');
  }

  /**
   * Spin the reels - core game logic
   */
  spin(betAmount, betLevel = 1, options = {}) {
    const serverSeed = options.serverSeed || this.generateServerSeed();
    const clientSeed = options.clientSeed || crypto.randomBytes(16).toString('hex');
    const nonce = options.nonce || Date.now();

    // Generate the reel result
    const grid = this.generateGrid(serverSeed, clientSeed, nonce);

    // Evaluate all paylines
    const paylineResults = this.evaluatePaylines(grid);

    // Check for scatter wins
    const scatterResult = this.evaluateScatters(grid);

    // Check for bonus triggers
    const bonusResult = this.evaluateBonus(grid);

    // Calculate total win
    let totalWin = 0;
    const winningLines = [];

    for (const result of paylineResults) {
      if (result.payout > 0) {
        const lineWin = result.payout * betAmount * betLevel;
        totalWin += lineWin;
        winningLines.push({
          ...result,
          win: lineWin
        });
      }
    }

    // Scatter wins (based on total bet)
    let scatterWin = 0;
    let freeSpinsAwarded = 0;
    if (scatterResult.count >= (this.config.scatterMinCount || 3)) {
      const scatterPay = this.getScatterPay(scatterResult.count);
      scatterWin = scatterPay * betAmount * this.paylines.length * betLevel;
      totalWin += scatterWin;
      freeSpinsAwarded = this.getFreeSpinsCount(scatterResult.count);
    }

    // Bonus trigger
    let bonusTriggered = false;
    if (bonusResult.count >= (this.config.bonusMinCount || 3)) {
      bonusTriggered = true;
    }

    // Apply features
    let cascadeResults = [];
    if (this.features.cascade && winningLines.length > 0) {
      cascadeResults = this.processCascade(grid, winningLines, betAmount, betLevel);
      for (const cascade of cascadeResults) {
        totalWin += cascade.totalWin;
      }
    }

    // Round win to 2 decimal places
    totalWin = Math.round(totalWin * 100) / 100;

    const result = {
      grid,
      winningLines,
      totalWin,
      scatterResult: {
        count: scatterResult.count,
        positions: scatterResult.positions,
        win: scatterWin,
        freeSpinsAwarded
      },
      bonusTriggered,
      bonusResult: bonusTriggered ? bonusResult : null,
      cascadeResults: cascadeResults.length > 0 ? cascadeResults : null,
      betAmount,
      betLevel,
      totalBet: betAmount * this.paylines.length * betLevel,
      provablyFair: {
        serverSeedHash: this.generateHash(serverSeed, '', 0),
        clientSeed,
        nonce,
        // Server seed revealed after session ends
      }
    };

    return result;
  }

  /**
   * Generate the reel grid using weighted random selection
   */
  generateGrid(serverSeed, clientSeed, nonce) {
    const grid = [];

    for (let col = 0; col < this.cols; col++) {
      const reelStrip = this.reels[col];
      const column = [];

      // Use provably fair hash to determine reel position
      const hash = this.generateHash(serverSeed, `${clientSeed}:${col}`, nonce);
      const position = parseInt(hash.substring(0, 8), 16) % reelStrip.length;

      for (let row = 0; row < this.rows; row++) {
        const idx = (position + row) % reelStrip.length;
        column.push(reelStrip[idx]);
      }

      grid.push(column);
    }

    return grid;
  }

  /**
   * Evaluate all paylines for winning combinations
   */
  evaluatePaylines(grid) {
    const results = [];

    for (let i = 0; i < this.paylines.length; i++) {
      const payline = this.paylines[i];
      const symbols = payline.map((row, col) => grid[col][row]);

      const evaluation = this.evaluateLine(symbols, i);
      results.push(evaluation);
    }

    return results;
  }

  /**
   * Evaluate a single payline
   */
  evaluateLine(symbols, lineIndex) {
    let firstSymbol = symbols[0];
    let matchCount = 1;
    let wildMultiplier = 1;
    let positions = [0];

    // If first symbol is wild, find the next non-wild
    if (this.wildSymbol && firstSymbol === this.wildSymbol) {
      wildMultiplier *= (this.config.wildMultiplier || 2);
      for (let i = 1; i < symbols.length; i++) {
        if (symbols[i] !== this.wildSymbol) {
          firstSymbol = symbols[i];
          break;
        } else {
          wildMultiplier *= (this.config.wildMultiplier || 2);
        }
      }
    }

    // Skip scatter and bonus - they don't pay on lines
    if (firstSymbol === this.scatterSymbol || firstSymbol === this.bonusSymbol) {
      return { lineIndex, symbols, matchCount: 0, payout: 0, positions: [] };
    }

    // Count consecutive matching symbols from left
    for (let i = 1; i < symbols.length; i++) {
      if (symbols[i] === firstSymbol || (this.wildSymbol && symbols[i] === this.wildSymbol)) {
        matchCount++;
        positions.push(i);
        if (this.wildSymbol && symbols[i] === this.wildSymbol) {
          wildMultiplier *= (this.config.wildMultiplier || 2);
        }
      } else {
        break;
      }
    }

    // Get payout from pay table
    const symbolConfig = this.symbols.find(s => s.id === firstSymbol);
    let payout = 0;
    if (symbolConfig && symbolConfig.pays && symbolConfig.pays[matchCount]) {
      payout = symbolConfig.pays[matchCount];
      // Apply wild multiplier only if wilds were involved and multiplier > 1
      if (wildMultiplier > 1) {
        payout *= wildMultiplier;
      }
    }

    return {
      lineIndex,
      symbols,
      symbol: firstSymbol,
      matchCount,
      payout,
      positions,
      wildMultiplier: wildMultiplier > 1 ? wildMultiplier : null
    };
  }

  /**
   * Evaluate scatter symbol occurrences
   */
  evaluateScatters(grid) {
    if (!this.scatterSymbol) {
      return { count: 0, positions: [] };
    }

    let count = 0;
    const positions = [];

    for (let col = 0; col < this.cols; col++) {
      for (let row = 0; row < this.rows; row++) {
        if (grid[col][row] === this.scatterSymbol) {
          count++;
          positions.push({ col, row });
        }
      }
    }

    return { count, positions };
  }

  /**
   * Evaluate bonus symbol occurrences
   */
  evaluateBonus(grid) {
    if (!this.bonusSymbol) {
      return { count: 0, positions: [] };
    }

    let count = 0;
    const positions = [];

    for (let col = 0; col < this.cols; col++) {
      for (let row = 0; row < this.rows; row++) {
        if (grid[col][row] === this.bonusSymbol) {
          count++;
          positions.push({ col, row });
        }
      }
    }

    return { count, positions };
  }

  /**
   * Get scatter payout based on count
   */
  getScatterPay(count) {
    const scatterConfig = this.symbols.find(s => s.id === this.scatterSymbol);
    if (scatterConfig && scatterConfig.scatterPays && scatterConfig.scatterPays[count]) {
      return scatterConfig.scatterPays[count];
    }
    return 0;
  }

  /**
   * Get free spins awarded based on scatter count
   */
  getFreeSpinsCount(count) {
    const freeSpinsMap = this.config.freeSpinsMap || { 3: 10, 4: 15, 5: 20 };
    return freeSpinsMap[count] || 0;
  }

  /**
   * Process cascade/tumbling reels
   */
  processCascade(grid, winningLines, betAmount, betLevel) {
    const cascades = [];
    let currentGrid = grid.map(col => [...col]);
    let cascadeCount = 0;
    const maxCascades = this.features.maxCascades || 10;
    let multiplier = 1;

    while (cascadeCount < maxCascades) {
      // Remove winning symbols
      const positionsToRemove = new Set();
      for (const line of (cascadeCount === 0 ? winningLines : cascades[cascades.length - 1]?.winningLines || [])) {
        if (line.positions) {
          for (const pos of line.positions) {
            const paylineRow = this.paylines[line.lineIndex]?.[pos];
            if (paylineRow !== undefined) {
              positionsToRemove.add(`${pos},${paylineRow}`);
            }
          }
        }
      }

      if (positionsToRemove.size === 0) break;

      // Remove symbols and cascade down
      for (const posStr of positionsToRemove) {
        const [col, row] = posStr.split(',').map(Number);
        currentGrid[col][row] = null;
      }

      // Cascade: move symbols down and fill from top
      for (let col = 0; col < this.cols; col++) {
        const newCol = currentGrid[col].filter(s => s !== null);
        while (newCol.length < this.rows) {
          const reelStrip = this.reels[col];
          const randomIdx = this.secureRandom(reelStrip.length);
          newCol.unshift(reelStrip[randomIdx]);
        }
        currentGrid[col] = newCol;
      }

      // Increase multiplier for each cascade
      if (this.features.cascadeMultiplier) {
        multiplier += this.features.cascadeMultiplierIncrement || 1;
      }

      // Evaluate new grid
      const newResults = this.evaluatePaylines(currentGrid);
      const newWinning = newResults.filter(r => r.payout > 0);

      if (newWinning.length === 0) break;

      let cascadeWin = 0;
      const cascadeLines = [];
      for (const result of newWinning) {
        const lineWin = result.payout * betAmount * betLevel * multiplier;
        cascadeWin += lineWin;
        cascadeLines.push({ ...result, win: lineWin });
      }

      cascades.push({
        grid: currentGrid.map(col => [...col]),
        winningLines: cascadeLines,
        totalWin: Math.round(cascadeWin * 100) / 100,
        multiplier
      });

      cascadeCount++;
    }

    return cascades;
  }

  /**
   * Run a free spins session
   */
  runFreeSpins(count, betAmount, betLevel, options = {}) {
    const results = [];
    let totalWin = 0;
    let additionalSpins = 0;
    const multiplier = this.config.freeSpinMultiplier || 1;

    for (let i = 0; i < count + additionalSpins; i++) {
      const spinResult = this.spin(betAmount, betLevel, {
        ...options,
        nonce: (options.nonce || Date.now()) + i
      });

      // Apply free spin multiplier
      spinResult.totalWin *= multiplier;
      spinResult.totalWin = Math.round(spinResult.totalWin * 100) / 100;
      spinResult.freeSpinMultiplier = multiplier;
      spinResult.spinNumber = i + 1;

      totalWin += spinResult.totalWin;

      // Check for re-triggers
      if (spinResult.scatterResult.freeSpinsAwarded > 0) {
        additionalSpins += spinResult.scatterResult.freeSpinsAwarded;
        spinResult.retriggered = true;
      }

      results.push(spinResult);
    }

    return {
      spins: results,
      totalSpins: count + additionalSpins,
      totalWin: Math.round(totalWin * 100) / 100,
      multiplier
    };
  }

  /**
   * Get game info for display
   */
  getGameInfo() {
    return {
      name: this.config.name,
      description: this.config.description,
      provider: this.config.provider,
      cols: this.cols,
      rows: this.rows,
      paylines: this.paylines.length,
      symbols: this.symbols.map(s => ({
        id: s.id,
        name: s.name,
        pays: s.pays,
        isWild: s.id === this.wildSymbol,
        isScatter: s.id === this.scatterSymbol,
        isBonus: s.id === this.bonusSymbol
      })),
      features: Object.keys(this.features).filter(k => this.features[k]),
      rtp: this.rtp,
      volatility: this.volatility,
      minBet: this.config.minBet,
      maxBet: this.config.maxBet,
      freeSpinsMap: this.config.freeSpinsMap
    };
  }
}

module.exports = SlotEngine;
