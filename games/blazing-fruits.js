/**
 * Blazing Fruits 7s - EGT-style classic slot game
 * 5x3 grid, 5 paylines, low-medium volatility
 * Features: Gamble Feature, Jackpot Cards, Scatter Pays
 */

module.exports = {
  id: 'blazing-fruits',
  name: 'Blazing Fruits 7s',
  description: 'A classic fruit machine with a modern twist. Simple, fast-paced action with the famous EGT Jackpot Cards bonus!',
  provider: 'OpenSlots',
  category: 'classic-slots',
  tags: ['fruit', 'classic', '7s', 'jackpot-cards'],
  rows: 3,
  volatility: 'low-medium',
  rtp: 96.04,
  minBet: 0.05,
  maxBet: 50,
  defaultBet: 0.05,

  wildSymbol: 'WILD',
  wildMultiplier: 2,
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  freeSpinsMap: { 3: 8, 4: 12, 5: 15 },
  freeSpinMultiplier: 2,

  features: {
    cascade: false,
    gambleFeature: true,
    jackpotCards: true,
    holdAndSpin: false
  },

  jackpots: {
    clubs: { name: 'Clubs Jackpot', seedAmount: 50, contribution: 0.005 },
    diamonds: { name: 'Diamonds Jackpot', seedAmount: 250, contribution: 0.008 },
    hearts: { name: 'Hearts Jackpot', seedAmount: 1000, contribution: 0.01 },
    spades: { name: 'Spades Jackpot', seedAmount: 5000, contribution: 0.015 }
  },

  symbols: [
    {
      id: 'SEVEN',
      name: 'Blazing Seven',
      pays: { 3: 100, 4: 500, 5: 2000 },
      weight: 1
    },
    {
      id: 'BELL',
      name: 'Golden Bell',
      pays: { 3: 20, 4: 60, 5: 200 },
      weight: 3
    },
    {
      id: 'WATERMELON',
      name: 'Watermelon',
      pays: { 3: 15, 4: 40, 5: 120 },
      weight: 4
    },
    {
      id: 'GRAPE',
      name: 'Grapes',
      pays: { 3: 10, 4: 30, 5: 80 },
      weight: 5
    },
    {
      id: 'PLUM',
      name: 'Plum',
      pays: { 3: 8, 4: 20, 5: 60 },
      weight: 6
    },
    {
      id: 'ORANGE',
      name: 'Orange',
      pays: { 3: 5, 4: 15, 5: 40 },
      weight: 8
    },
    {
      id: 'LEMON',
      name: 'Lemon',
      pays: { 3: 5, 4: 12, 5: 30 },
      weight: 8
    },
    {
      id: 'CHERRY',
      name: 'Cherry',
      pays: { 2: 2, 3: 5, 4: 10, 5: 25 },
      weight: 10
    },
    {
      id: 'WILD',
      name: 'Star Wild',
      pays: { 3: 100, 4: 500, 5: 2000 },
      weight: 1,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Dollar Scatter',
      pays: {},
      scatterPays: { 3: 5, 4: 20, 5: 100 },
      weight: 2,
      isScatter: true
    }
  ],

  paylines: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
  ],

  reels: [
    ['CHERRY', 'LEMON', 'ORANGE', 'CHERRY', 'PLUM', 'LEMON', 'GRAPE', 'CHERRY', 'ORANGE', 'WATERMELON',
     'LEMON', 'CHERRY', 'BELL', 'ORANGE', 'LEMON', 'CHERRY', 'PLUM', 'WILD', 'LEMON', 'ORANGE',
     'CHERRY', 'SCATTER', 'LEMON', 'GRAPE', 'CHERRY', 'ORANGE', 'SEVEN', 'LEMON', 'CHERRY', 'PLUM'],
    ['LEMON', 'CHERRY', 'PLUM', 'ORANGE', 'CHERRY', 'GRAPE', 'LEMON', 'ORANGE', 'CHERRY', 'BELL',
     'LEMON', 'CHERRY', 'WATERMELON', 'ORANGE', 'LEMON', 'WILD', 'CHERRY', 'ORANGE', 'PLUM', 'LEMON',
     'CHERRY', 'SCATTER', 'ORANGE', 'LEMON', 'GRAPE', 'CHERRY', 'SEVEN', 'ORANGE', 'LEMON', 'CHERRY'],
    ['ORANGE', 'LEMON', 'GRAPE', 'CHERRY', 'LEMON', 'PLUM', 'ORANGE', 'CHERRY', 'WATERMELON', 'LEMON',
     'CHERRY', 'BELL', 'ORANGE', 'LEMON', 'WILD', 'CHERRY', 'ORANGE', 'LEMON', 'SCATTER', 'GRAPE',
     'CHERRY', 'PLUM', 'ORANGE', 'LEMON', 'CHERRY', 'SEVEN', 'ORANGE', 'LEMON', 'CHERRY', 'ORANGE'],
    ['PLUM', 'CHERRY', 'LEMON', 'ORANGE', 'GRAPE', 'CHERRY', 'LEMON', 'BELL', 'ORANGE', 'CHERRY',
     'WATERMELON', 'LEMON', 'CHERRY', 'ORANGE', 'PLUM', 'WILD', 'LEMON', 'CHERRY', 'SCATTER', 'ORANGE',
     'LEMON', 'GRAPE', 'CHERRY', 'ORANGE', 'SEVEN', 'LEMON', 'CHERRY', 'PLUM', 'ORANGE', 'LEMON'],
    ['GRAPE', 'ORANGE', 'CHERRY', 'LEMON', 'PLUM', 'ORANGE', 'BELL', 'CHERRY', 'LEMON', 'WATERMELON',
     'ORANGE', 'CHERRY', 'LEMON', 'GRAPE', 'ORANGE', 'CHERRY', 'WILD', 'LEMON', 'SCATTER', 'ORANGE',
     'CHERRY', 'SEVEN', 'LEMON', 'PLUM', 'ORANGE', 'CHERRY', 'LEMON', 'ORANGE', 'CHERRY', 'GRAPE']
  ],

  theme: {
    primary: '#FF4500',
    secondary: '#FFD700',
    background: '#1a0505',
    accent: '#FF6347',
    reelBackground: '#0d0202'
  }
};
