/**
 * Lucky Dragon Fortune - EGT-style Asian themed slot
 * 5x3 grid, 15 paylines, medium volatility
 * Features: Free Spins, Jackpot Cards, Gamble, Hold Feature
 */

module.exports = {
  id: 'lucky-dragon-fortune',
  name: 'Lucky Dragon Fortune',
  description: 'Enter the realm of the lucky dragon where fortune favors the bold! Traditional EGT-style gameplay with jackpot cards.',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['asian', 'dragon', 'fortune', 'jackpot-cards', 'classic-feel'],
  rows: 3,
  volatility: 'medium',
  rtp: 96.15,
  minBet: 0.15,
  maxBet: 75,
  defaultBet: 0.15,

  wildSymbol: 'WILD',
  wildMultiplier: 1,
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  freeSpinsMap: { 3: 15, 4: 20, 5: 30 },
  freeSpinMultiplier: 2,

  features: {
    cascade: false,
    gambleFeature: true,
    jackpotCards: true,
    holdFeature: true,
    expandingWilds: false
  },

  jackpots: {
    clubs: { name: 'Bronze Dragon', seedAmount: 80, contribution: 0.005 },
    diamonds: { name: 'Silver Dragon', seedAmount: 400, contribution: 0.008 },
    hearts: { name: 'Gold Dragon', seedAmount: 2000, contribution: 0.01 },
    spades: { name: 'Jade Dragon', seedAmount: 8000, contribution: 0.015 }
  },

  symbols: [
    {
      id: 'DRAGON',
      name: 'Golden Dragon',
      pays: { 2: 5, 3: 50, 4: 150, 5: 600 },
      weight: 2
    },
    {
      id: 'PHOENIX',
      name: 'Phoenix',
      pays: { 2: 3, 3: 30, 4: 80, 5: 250 },
      weight: 3
    },
    {
      id: 'TIGER',
      name: 'White Tiger',
      pays: { 3: 20, 4: 50, 5: 150 },
      weight: 4
    },
    {
      id: 'TURTLE',
      name: 'Black Turtle',
      pays: { 3: 15, 4: 40, 5: 100 },
      weight: 5
    },
    {
      id: 'LANTERN',
      name: 'Red Lantern',
      pays: { 3: 10, 4: 25, 5: 70 },
      weight: 6
    },
    {
      id: 'FAN',
      name: 'Paper Fan',
      pays: { 3: 5, 4: 15, 5: 50 },
      weight: 8
    },
    {
      id: 'COIN',
      name: 'Lucky Coin',
      pays: { 3: 5, 4: 15, 5: 50 },
      weight: 8
    },
    {
      id: 'ACE',
      name: 'Ace',
      pays: { 3: 3, 4: 10, 5: 30 },
      weight: 10
    },
    {
      id: 'KING',
      name: 'King',
      pays: { 3: 3, 4: 10, 5: 30 },
      weight: 10
    },
    {
      id: 'QUEEN',
      name: 'Queen',
      pays: { 3: 2, 4: 5, 5: 20 },
      weight: 12
    },
    {
      id: 'WILD',
      name: 'Dragon Pearl Wild',
      pays: { 2: 5, 3: 50, 4: 150, 5: 600 },
      weight: 2,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Yin Yang Scatter',
      pays: {},
      scatterPays: { 3: 3, 4: 15, 5: 60 },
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
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [1, 0, 1, 0, 1],
    [1, 2, 1, 2, 1],
    [0, 0, 2, 0, 0],
    [2, 2, 0, 2, 2],
  ],

  reels: [
    ['QUEEN', 'KING', 'DRAGON', 'ACE', 'COIN', 'TURTLE', 'FAN', 'QUEEN', 'KING', 'TIGER',
     'ACE', 'PHOENIX', 'COIN', 'QUEEN', 'KING', 'WILD', 'ACE', 'FAN', 'LANTERN', 'COIN',
     'QUEEN', 'SCATTER', 'KING', 'ACE', 'QUEEN', 'COIN', 'KING', 'FAN', 'TURTLE', 'ACE'],
    ['KING', 'QUEEN', 'PHOENIX', 'COIN', 'ACE', 'DRAGON', 'FAN', 'KING', 'QUEEN', 'TURTLE',
     'ACE', 'COIN', 'WILD', 'KING', 'QUEEN', 'LANTERN', 'COIN', 'ACE', 'TIGER', 'KING',
     'SCATTER', 'QUEEN', 'COIN', 'FAN', 'ACE', 'KING', 'QUEEN', 'LANTERN', 'COIN', 'TIGER'],
    ['ACE', 'COIN', 'TURTLE', 'KING', 'QUEEN', 'PHOENIX', 'FAN', 'ACE', 'DRAGON', 'KING',
     'QUEEN', 'WILD', 'COIN', 'ACE', 'KING', 'TIGER', 'QUEEN', 'SCATTER', 'COIN', 'ACE',
     'KING', 'FAN', 'LANTERN', 'QUEEN', 'KING', 'ACE', 'COIN', 'QUEEN', 'KING', 'TURTLE'],
    ['COIN', 'ACE', 'TIGER', 'QUEEN', 'KING', 'DRAGON', 'COIN', 'FAN', 'PHOENIX', 'ACE',
     'QUEEN', 'TURTLE', 'KING', 'WILD', 'COIN', 'ACE', 'QUEEN', 'LANTERN', 'KING', 'SCATTER',
     'COIN', 'ACE', 'FAN', 'QUEEN', 'KING', 'COIN', 'TIGER', 'ACE', 'QUEEN', 'FAN'],
    ['FAN', 'COIN', 'LANTERN', 'ACE', 'QUEEN', 'TURTLE', 'KING', 'FAN', 'TIGER', 'COIN',
     'PHOENIX', 'ACE', 'DRAGON', 'WILD', 'QUEEN', 'KING', 'COIN', 'ACE', 'LANTERN', 'FAN',
     'QUEEN', 'SCATTER', 'KING', 'COIN', 'ACE', 'FAN', 'QUEEN', 'KING', 'COIN', 'TURTLE']
  ],

  theme: {
    primary: '#FF0000',
    secondary: '#FFD700',
    background: '#1a0000',
    accent: '#FF4500',
    reelBackground: '#0d0000'
  }
};
