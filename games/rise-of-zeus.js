/**
 * Rise of Zeus - Pragmatic-style mythological slot
 * 5x4 grid, 30 paylines, medium-high volatility
 * Features: Free Spins with Multiplier, Expanding Wilds, Lightning Respins
 */

module.exports = {
  id: 'rise-of-zeus',
  name: 'Rise of Zeus',
  description: 'Ascend Mount Olympus and harness the power of Zeus! Lightning respins and expanding wilds bring divine wins!',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['mythology', 'greek', 'zeus', 'lightning', 'expanding-wilds'],
  rows: 4,
  volatility: 'medium-high',
  rtp: 96.45,
  minBet: 0.30,
  maxBet: 150,
  defaultBet: 0.30,

  wildSymbol: 'WILD',
  wildMultiplier: 1,
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  freeSpinsMap: { 3: 10, 4: 15, 5: 25 },
  freeSpinMultiplier: 3,

  features: {
    cascade: false,
    expandingWilds: true,
    lightningRespin: true,
    multiplierInFreeSpins: true
  },

  symbols: [
    {
      id: 'ZEUS',
      name: 'Zeus',
      pays: { 3: 30, 4: 80, 5: 300 },
      weight: 2
    },
    {
      id: 'ATHENA',
      name: 'Athena',
      pays: { 3: 20, 4: 60, 5: 200 },
      weight: 3
    },
    {
      id: 'POSEIDON',
      name: 'Poseidon',
      pays: { 3: 15, 4: 40, 5: 120 },
      weight: 4
    },
    {
      id: 'PEGASUS',
      name: 'Pegasus',
      pays: { 3: 10, 4: 30, 5: 80 },
      weight: 5
    },
    {
      id: 'HELMET',
      name: 'Spartan Helmet',
      pays: { 3: 8, 4: 20, 5: 60 },
      weight: 6
    },
    {
      id: 'SHIELD',
      name: 'Shield',
      pays: { 3: 5, 4: 12, 5: 40 },
      weight: 8
    },
    {
      id: 'SWORD',
      name: 'Sword',
      pays: { 3: 5, 4: 12, 5: 40 },
      weight: 8
    },
    {
      id: 'LAUREL',
      name: 'Laurel Wreath',
      pays: { 3: 3, 4: 8, 5: 25 },
      weight: 10
    },
    {
      id: 'COLUMN',
      name: 'Greek Column',
      pays: { 3: 3, 4: 8, 5: 25 },
      weight: 10
    },
    {
      id: 'OLIVE',
      name: 'Olive Branch',
      pays: { 3: 2, 4: 5, 5: 15 },
      weight: 12
    },
    {
      id: 'WILD',
      name: 'Lightning Wild',
      pays: { 3: 30, 4: 80, 5: 300 },
      weight: 2,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Olympus Scatter',
      pays: {},
      scatterPays: { 3: 3, 4: 10, 5: 50 },
      weight: 2,
      isScatter: true
    }
  ],

  paylines: [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [3, 3, 3, 3, 3],
    [0, 1, 2, 1, 0],
    [3, 2, 1, 2, 3],
    [0, 0, 1, 2, 3],
    [3, 3, 2, 1, 0],
    [1, 0, 0, 0, 1],
    [2, 3, 3, 3, 2],
    [0, 1, 0, 1, 0],
    [3, 2, 3, 2, 3],
    [1, 0, 1, 0, 1],
    [2, 3, 2, 3, 2],
    [0, 1, 1, 1, 0],
    [3, 2, 2, 2, 3],
    [0, 0, 1, 0, 0],
    [3, 3, 2, 3, 3],
    [1, 2, 3, 2, 1],
    [2, 1, 0, 1, 2],
    [0, 0, 2, 0, 0],
    [3, 3, 1, 3, 3],
    [1, 1, 0, 1, 1],
    [2, 2, 3, 2, 2],
    [0, 2, 0, 2, 0],
    [3, 1, 3, 1, 3],
    [1, 0, 2, 0, 1],
    [2, 3, 1, 3, 2],
    [0, 1, 2, 3, 2],
    [3, 2, 1, 0, 1],
  ],

  reels: [
    ['OLIVE', 'COLUMN', 'ZEUS', 'LAUREL', 'SWORD', 'POSEIDON', 'SHIELD', 'OLIVE', 'COLUMN', 'PEGASUS',
     'LAUREL', 'ATHENA', 'SWORD', 'OLIVE', 'COLUMN', 'WILD', 'LAUREL', 'SHIELD', 'HELMET', 'SWORD',
     'OLIVE', 'SCATTER', 'COLUMN', 'LAUREL', 'OLIVE', 'SWORD', 'COLUMN', 'SHIELD', 'PEGASUS', 'LAUREL',
     'OLIVE', 'COLUMN', 'HELMET', 'LAUREL', 'SWORD', 'OLIVE', 'SHIELD', 'COLUMN', 'POSEIDON', 'LAUREL'],
    ['COLUMN', 'OLIVE', 'ATHENA', 'SWORD', 'LAUREL', 'ZEUS', 'SHIELD', 'COLUMN', 'OLIVE', 'POSEIDON',
     'LAUREL', 'SWORD', 'WILD', 'COLUMN', 'OLIVE', 'HELMET', 'SWORD', 'LAUREL', 'PEGASUS', 'COLUMN',
     'SCATTER', 'OLIVE', 'SWORD', 'SHIELD', 'LAUREL', 'COLUMN', 'OLIVE', 'HELMET', 'SWORD', 'LAUREL',
     'SHIELD', 'COLUMN', 'OLIVE', 'SWORD', 'LAUREL', 'COLUMN', 'PEGASUS', 'OLIVE', 'SWORD', 'SHIELD'],
    ['SWORD', 'LAUREL', 'POSEIDON', 'OLIVE', 'COLUMN', 'ATHENA', 'SWORD', 'LAUREL', 'ZEUS', 'OLIVE',
     'COLUMN', 'WILD', 'LAUREL', 'SWORD', 'OLIVE', 'PEGASUS', 'COLUMN', 'SCATTER', 'SWORD', 'LAUREL',
     'OLIVE', 'SHIELD', 'HELMET', 'COLUMN', 'OLIVE', 'SWORD', 'LAUREL', 'COLUMN', 'OLIVE', 'SHIELD',
     'SWORD', 'HELMET', 'LAUREL', 'OLIVE', 'COLUMN', 'SWORD', 'LAUREL', 'POSEIDON', 'COLUMN', 'OLIVE'],
    ['LAUREL', 'SWORD', 'HELMET', 'COLUMN', 'OLIVE', 'ZEUS', 'LAUREL', 'COLUMN', 'ATHENA', 'SWORD',
     'OLIVE', 'POSEIDON', 'COLUMN', 'WILD', 'LAUREL', 'SWORD', 'OLIVE', 'PEGASUS', 'COLUMN', 'SCATTER',
     'OLIVE', 'SWORD', 'SHIELD', 'LAUREL', 'COLUMN', 'OLIVE', 'SWORD', 'HELMET', 'LAUREL', 'COLUMN',
     'SHIELD', 'OLIVE', 'SWORD', 'LAUREL', 'COLUMN', 'PEGASUS', 'OLIVE', 'SWORD', 'HELMET', 'LAUREL'],
    ['SHIELD', 'COLUMN', 'PEGASUS', 'OLIVE', 'LAUREL', 'POSEIDON', 'SWORD', 'SHIELD', 'ATHENA', 'COLUMN',
     'ZEUS', 'OLIVE', 'LAUREL', 'HELMET', 'WILD', 'SWORD', 'COLUMN', 'OLIVE', 'PEGASUS', 'LAUREL',
     'SHIELD', 'SCATTER', 'SWORD', 'OLIVE', 'COLUMN', 'LAUREL', 'SWORD', 'OLIVE', 'SHIELD', 'COLUMN',
     'HELMET', 'LAUREL', 'SWORD', 'OLIVE', 'COLUMN', 'SHIELD', 'LAUREL', 'POSEIDON', 'SWORD', 'OLIVE']
  ],

  theme: {
    primary: '#4169E1',
    secondary: '#FFD700',
    background: '#0a0a2e',
    accent: '#87CEEB',
    reelBackground: '#050520'
  }
};
