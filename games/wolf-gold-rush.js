/**
 * Wolf Gold Rush - Pragmatic-style slot game
 * 5x3 grid, 25 paylines, medium-high volatility
 * Features: Free Spins, Money Respin, Stacked Wilds
 */

module.exports = {
  id: 'wolf-gold-rush',
  name: 'Wolf Gold Rush',
  description: 'Run with the wolves under the moonlit sky. Stacked wilds and money respin features await!',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['animal', 'nature', 'stacked-wilds', 'respin'],
  rows: 3,
  volatility: 'medium-high',
  rtp: 96.20,
  minBet: 0.25,
  maxBet: 125,
  defaultBet: 0.25,

  wildSymbol: 'WILD',
  wildMultiplier: 1,
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  bonusSymbol: 'MOON',
  bonusMinCount: 6,
  freeSpinsMap: { 3: 10, 4: 15, 5: 25 },
  freeSpinMultiplier: 2,

  features: {
    cascade: false,
    stackedWilds: true,
    moneyRespin: true,
    expandingWilds: false
  },

  symbols: [
    {
      id: 'WOLF',
      name: 'Alpha Wolf',
      pays: { 3: 40, 4: 100, 5: 400 },
      weight: 2
    },
    {
      id: 'EAGLE',
      name: 'Golden Eagle',
      pays: { 3: 20, 4: 60, 5: 200 },
      weight: 3
    },
    {
      id: 'HORSE',
      name: 'Mustang',
      pays: { 3: 15, 4: 40, 5: 120 },
      weight: 4
    },
    {
      id: 'BISON',
      name: 'Bison',
      pays: { 3: 10, 4: 30, 5: 80 },
      weight: 5
    },
    {
      id: 'COUGAR',
      name: 'Cougar',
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
      name: 'Wild Canyon',
      pays: { 3: 40, 4: 100, 5: 400 },
      weight: 2,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Scatter Totem',
      pays: {},
      scatterPays: { 3: 3, 4: 15, 5: 60 },
      weight: 2,
      isScatter: true
    },
    {
      id: 'MOON',
      name: 'Full Moon',
      pays: {},
      weight: 3,
      isBonus: true,
      bonusValues: [1, 2, 3, 5, 8, 10, 15, 25, 50, 'mini', 'minor', 'major', 'grand']
    }
  ],

  paylines: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [1, 0, 1, 0, 1],
    [1, 2, 1, 2, 1],
    [0, 1, 1, 1, 0],
    [2, 1, 1, 1, 2],
    [0, 0, 1, 0, 0],
    [2, 2, 1, 2, 2],
    [1, 0, 1, 2, 1],
    [0, 2, 0, 2, 0],
    [2, 0, 2, 0, 2],
    [0, 0, 2, 0, 0],
    [2, 2, 0, 2, 2],
    [0, 2, 2, 2, 0],
    [2, 0, 0, 0, 2],
    [1, 1, 0, 1, 1],
  ],

  reels: [
    ['JACK', 'QUEEN', 'WOLF', 'TEN', 'KING', 'BISON', 'ACE', 'QUEEN', 'JACK', 'HORSE',
     'TEN', 'EAGLE', 'QUEEN', 'JACK', 'TEN', 'WILD', 'QUEEN', 'JACK', 'COUGAR', 'ACE',
     'KING', 'SCATTER', 'TEN', 'QUEEN', 'JACK', 'MOON', 'TEN', 'KING', 'ACE', 'QUEEN',
     'JACK', 'TEN', 'BISON', 'QUEEN', 'KING', 'JACK', 'TEN', 'ACE', 'QUEEN', 'HORSE'],
    ['QUEEN', 'JACK', 'EAGLE', 'TEN', 'KING', 'WOLF', 'ACE', 'QUEEN', 'JACK', 'BISON',
     'TEN', 'KING', 'WILD', 'QUEEN', 'JACK', 'COUGAR', 'TEN', 'ACE', 'QUEEN', 'JACK',
     'SCATTER', 'TEN', 'KING', 'HORSE', 'MOON', 'QUEEN', 'JACK', 'TEN', 'ACE', 'QUEEN',
     'KING', 'JACK', 'TEN', 'MOON', 'QUEEN', 'ACE', 'JACK', 'TEN', 'KING', 'BISON'],
    ['TEN', 'KING', 'HORSE', 'QUEEN', 'JACK', 'EAGLE', 'ACE', 'TEN', 'QUEEN', 'WOLF',
     'JACK', 'KING', 'TEN', 'WILD', 'QUEEN', 'JACK', 'BISON', 'ACE', 'TEN', 'COUGAR',
     'SCATTER', 'QUEEN', 'KING', 'JACK', 'TEN', 'ACE', 'MOON', 'QUEEN', 'JACK', 'TEN',
     'KING', 'QUEEN', 'ACE', 'JACK', 'TEN', 'MOON', 'QUEEN', 'KING', 'JACK', 'HORSE'],
    ['KING', 'ACE', 'BISON', 'QUEEN', 'JACK', 'TEN', 'HORSE', 'KING', 'QUEEN', 'EAGLE',
     'JACK', 'TEN', 'ACE', 'WOLF', 'QUEEN', 'WILD', 'JACK', 'TEN', 'KING', 'COUGAR',
     'ACE', 'SCATTER', 'QUEEN', 'JACK', 'MOON', 'TEN', 'KING', 'ACE', 'QUEEN', 'JACK',
     'TEN', 'KING', 'MOON', 'QUEEN', 'ACE', 'JACK', 'TEN', 'KING', 'BISON', 'QUEEN'],
    ['ACE', 'KING', 'COUGAR', 'QUEEN', 'TEN', 'JACK', 'WOLF', 'ACE', 'KING', 'HORSE',
     'QUEEN', 'JACK', 'TEN', 'EAGLE', 'WILD', 'ACE', 'QUEEN', 'JACK', 'BISON', 'TEN',
     'KING', 'SCATTER', 'ACE', 'MOON', 'QUEEN', 'JACK', 'TEN', 'KING', 'ACE', 'QUEEN',
     'JACK', 'TEN', 'MOON', 'KING', 'ACE', 'QUEEN', 'JACK', 'TEN', 'HORSE', 'KING']
  ],

  theme: {
    primary: '#FF8C00',
    secondary: '#4B0082',
    background: '#1a1a2e',
    accent: '#FFD700',
    reelBackground: '#0f0f23'
  }
};
