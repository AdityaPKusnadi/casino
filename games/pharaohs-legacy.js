/**
 * Pharaoh's Legacy - EGT-style slot game
 * 5x3 grid, 10 paylines, medium volatility
 * Features: Free Spins, Gamble Feature, Expanding Symbols in Free Spins
 */

module.exports = {
  id: 'pharaohs-legacy',
  name: "Pharaoh's Legacy",
  description: 'Uncover the secrets of ancient Egypt. Expanding symbols during free spins lead to massive wins!',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['egypt', 'ancient', 'expanding', 'classic-feel'],
  rows: 3,
  volatility: 'medium',
  rtp: 96.38,
  minBet: 0.10,
  maxBet: 100,
  defaultBet: 0.10,

  wildSymbol: 'WILD',
  wildMultiplier: 1,
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  freeSpinsMap: { 3: 12, 4: 20, 5: 30 },
  freeSpinMultiplier: 1,

  features: {
    cascade: false,
    expandingSymbolInFreeSpins: true,
    gambleFeature: true,
    jackpotCards: true
  },

  // Jackpot levels (EGT-style card jackpot)
  jackpots: {
    clubs: { name: 'Clubs Jackpot', seedAmount: 100, contribution: 0.005 },
    diamonds: { name: 'Diamonds Jackpot', seedAmount: 500, contribution: 0.008 },
    hearts: { name: 'Hearts Jackpot', seedAmount: 2500, contribution: 0.01 },
    spades: { name: 'Spades Jackpot', seedAmount: 10000, contribution: 0.015 }
  },

  symbols: [
    {
      id: 'PHARAOH',
      name: 'Pharaoh',
      pays: { 2: 5, 3: 40, 4: 100, 5: 500 },
      weight: 2
    },
    {
      id: 'CLEOPATRA',
      name: 'Cleopatra',
      pays: { 2: 3, 3: 25, 4: 60, 5: 200 },
      weight: 3
    },
    {
      id: 'ANUBIS',
      name: 'Anubis',
      pays: { 2: 2, 3: 15, 4: 40, 5: 120 },
      weight: 4
    },
    {
      id: 'HORUS',
      name: 'Eye of Horus',
      pays: { 3: 10, 4: 30, 5: 80 },
      weight: 5
    },
    {
      id: 'SCARAB',
      name: 'Scarab',
      pays: { 3: 8, 4: 20, 5: 60 },
      weight: 6
    },
    {
      id: 'ACE',
      name: 'Ace',
      pays: { 3: 5, 4: 12, 5: 40 },
      weight: 8
    },
    {
      id: 'KING',
      name: 'King',
      pays: { 3: 5, 4: 12, 5: 40 },
      weight: 8
    },
    {
      id: 'QUEEN',
      name: 'Queen',
      pays: { 3: 3, 4: 8, 5: 25 },
      weight: 10
    },
    {
      id: 'JACK',
      name: 'Jack',
      pays: { 3: 3, 4: 8, 5: 25 },
      weight: 10
    },
    {
      id: 'TEN',
      name: 'Ten',
      pays: { 3: 2, 4: 5, 5: 15 },
      weight: 12
    },
    {
      id: 'WILD',
      name: 'Pyramid Wild',
      pays: { 2: 5, 3: 40, 4: 100, 5: 500 },
      weight: 2,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Golden Scarab Scatter',
      pays: {},
      scatterPays: { 3: 2, 4: 10, 5: 50 },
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
    [0, 0, 1, 0, 0],
    [2, 2, 1, 2, 2],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [1, 0, 1, 0, 1],
  ],

  reels: [
    ['JACK', 'ACE', 'PHARAOH', 'TEN', 'QUEEN', 'ANUBIS', 'KING', 'TEN', 'JACK', 'HORUS',
     'QUEEN', 'CLEOPATRA', 'ACE', 'JACK', 'TEN', 'WILD', 'QUEEN', 'KING', 'SCARAB', 'ACE',
     'TEN', 'JACK', 'SCATTER', 'QUEEN', 'KING', 'TEN', 'ACE', 'JACK', 'QUEEN', 'HORUS'],
    ['QUEEN', 'TEN', 'CLEOPATRA', 'JACK', 'KING', 'PHARAOH', 'ACE', 'TEN', 'QUEEN', 'ANUBIS',
     'JACK', 'KING', 'WILD', 'TEN', 'ACE', 'SCARAB', 'QUEEN', 'JACK', 'HORUS', 'TEN',
     'SCATTER', 'KING', 'ACE', 'QUEEN', 'JACK', 'TEN', 'KING', 'ACE', 'QUEEN', 'SCARAB'],
    ['KING', 'JACK', 'ANUBIS', 'TEN', 'ACE', 'CLEOPATRA', 'QUEEN', 'JACK', 'PHARAOH', 'TEN',
     'KING', 'WILD', 'ACE', 'QUEEN', 'TEN', 'HORUS', 'JACK', 'SCATTER', 'KING', 'TEN',
     'ACE', 'QUEEN', 'SCARAB', 'JACK', 'TEN', 'KING', 'ACE', 'QUEEN', 'JACK', 'ANUBIS'],
    ['TEN', 'QUEEN', 'HORUS', 'KING', 'JACK', 'PHARAOH', 'ACE', 'TEN', 'CLEOPATRA', 'QUEEN',
     'JACK', 'ANUBIS', 'KING', 'WILD', 'TEN', 'ACE', 'QUEEN', 'SCARAB', 'JACK', 'SCATTER',
     'TEN', 'KING', 'ACE', 'QUEEN', 'JACK', 'TEN', 'KING', 'HORUS', 'ACE', 'QUEEN'],
    ['ACE', 'KING', 'SCARAB', 'QUEEN', 'TEN', 'ANUBIS', 'JACK', 'KING', 'HORUS', 'ACE',
     'CLEOPATRA', 'TEN', 'QUEEN', 'PHARAOH', 'WILD', 'JACK', 'KING', 'TEN', 'ACE', 'SCATTER',
     'QUEEN', 'JACK', 'TEN', 'KING', 'ACE', 'QUEEN', 'JACK', 'TEN', 'SCARAB', 'KING']
  ],

  theme: {
    primary: '#FFD700',
    secondary: '#8B4513',
    background: '#1a1205',
    accent: '#DAA520',
    reelBackground: '#0d0a02'
  }
};
