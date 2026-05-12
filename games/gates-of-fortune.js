/**
 * Gates of Fortune - Pragmatic-style slot game
 * 5x3 grid, 20 paylines, high volatility
 * Features: Free Spins, Multiplier Wilds, Tumbling Reels
 */

module.exports = {
  id: 'gates-of-fortune',
  name: 'Gates of Fortune',
  description: 'Enter the ancient gates and discover treasures beyond imagination! Features tumbling reels with increasing multipliers.',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['ancient', 'treasure', 'tumble', 'multiplier'],
  rows: 3,
  volatility: 'high',
  rtp: 96.50,
  minBet: 0.20,
  maxBet: 100,
  defaultBet: 0.20,

  // Wild configuration
  wildSymbol: 'WILD',
  wildMultiplier: 1,

  // Scatter configuration
  scatterSymbol: 'SCATTER',
  scatterMinCount: 3,
  freeSpinsMap: { 3: 12, 4: 16, 5: 20 },
  freeSpinMultiplier: 1,

  // Features
  features: {
    cascade: true,
    cascadeMultiplier: true,
    cascadeMultiplierIncrement: 1,
    maxCascades: 15,
    expandingWilds: false,
    megaways: false
  },

  // Symbol definitions with pay table (pays per coin for N matching)
  symbols: [
    {
      id: 'CROWN',
      name: 'Golden Crown',
      pays: { 3: 50, 4: 125, 5: 500 },
      weight: 2
    },
    {
      id: 'RING',
      name: 'Ruby Ring',
      pays: { 3: 25, 4: 75, 5: 250 },
      weight: 3
    },
    {
      id: 'GOBLET',
      name: 'Golden Goblet',
      pays: { 3: 15, 4: 50, 5: 150 },
      weight: 4
    },
    {
      id: 'NECKLACE',
      name: 'Emerald Necklace',
      pays: { 3: 10, 4: 40, 5: 100 },
      weight: 5
    },
    {
      id: 'GEM_RED',
      name: 'Red Gem',
      pays: { 3: 5, 4: 15, 5: 50 },
      weight: 8
    },
    {
      id: 'GEM_BLUE',
      name: 'Blue Gem',
      pays: { 3: 5, 4: 15, 5: 50 },
      weight: 8
    },
    {
      id: 'GEM_GREEN',
      name: 'Green Gem',
      pays: { 3: 3, 4: 10, 5: 30 },
      weight: 10
    },
    {
      id: 'GEM_PURPLE',
      name: 'Purple Gem',
      pays: { 3: 3, 4: 10, 5: 30 },
      weight: 10
    },
    {
      id: 'WILD',
      name: 'Wild Gate',
      pays: { 3: 50, 4: 125, 5: 500 },
      weight: 2,
      isWild: true
    },
    {
      id: 'SCATTER',
      name: 'Scatter Orb',
      pays: {},
      scatterPays: { 3: 2, 4: 10, 5: 50 },
      weight: 2,
      isScatter: true
    }
  ],

  // Paylines (row positions for each reel, 0-indexed)
  paylines: [
    [1, 1, 1, 1, 1],  // Middle straight
    [0, 0, 0, 0, 0],  // Top straight
    [2, 2, 2, 2, 2],  // Bottom straight
    [0, 1, 2, 1, 0],  // V shape
    [2, 1, 0, 1, 2],  // Inverted V
    [0, 0, 1, 2, 2],  // Diagonal down
    [2, 2, 1, 0, 0],  // Diagonal up
    [1, 0, 0, 0, 1],  // U shape top
    [1, 2, 2, 2, 1],  // U shape bottom
    [0, 1, 0, 1, 0],  // Zigzag top
    [2, 1, 2, 1, 2],  // Zigzag bottom
    [1, 0, 1, 0, 1],  // W shape
    [1, 2, 1, 2, 1],  // M shape
    [0, 1, 1, 1, 0],  // Mild V
    [2, 1, 1, 1, 2],  // Mild inverted V
    [0, 0, 1, 0, 0],  // Bump top
    [2, 2, 1, 2, 2],  // Bump bottom
    [1, 0, 1, 2, 1],  // Snake
    [0, 2, 0, 2, 0],  // Big zigzag
    [2, 0, 2, 0, 2],  // Big zigzag reverse
  ],

  // Reel strips (weighted symbol distribution)
  reels: [
    // Reel 1
    ['GEM_RED', 'GEM_BLUE', 'CROWN', 'GEM_GREEN', 'GEM_PURPLE', 'NECKLACE', 'GEM_RED', 'GOBLET', 'GEM_BLUE', 'GEM_GREEN',
     'RING', 'GEM_PURPLE', 'GEM_RED', 'GEM_GREEN', 'WILD', 'GEM_BLUE', 'GEM_PURPLE', 'NECKLACE', 'GEM_RED', 'SCATTER',
     'GEM_GREEN', 'GOBLET', 'GEM_BLUE', 'GEM_RED', 'GEM_PURPLE', 'RING', 'GEM_GREEN', 'GEM_BLUE', 'CROWN', 'GEM_RED'],
    // Reel 2
    ['GEM_BLUE', 'GEM_GREEN', 'GOBLET', 'GEM_RED', 'GEM_PURPLE', 'RING', 'GEM_BLUE', 'GEM_GREEN', 'NECKLACE', 'GEM_RED',
     'GEM_PURPLE', 'WILD', 'GEM_GREEN', 'CROWN', 'GEM_BLUE', 'GEM_RED', 'GEM_PURPLE', 'GEM_GREEN', 'SCATTER', 'GEM_BLUE',
     'GEM_RED', 'NECKLACE', 'GEM_PURPLE', 'GEM_GREEN', 'GOBLET', 'GEM_BLUE', 'GEM_RED', 'RING', 'GEM_GREEN', 'GEM_PURPLE'],
    // Reel 3
    ['GEM_GREEN', 'GEM_RED', 'NECKLACE', 'GEM_BLUE', 'GEM_PURPLE', 'CROWN', 'GEM_GREEN', 'GEM_RED', 'RING', 'GEM_BLUE',
     'WILD', 'GEM_PURPLE', 'GEM_GREEN', 'GOBLET', 'GEM_RED', 'GEM_BLUE', 'GEM_PURPLE', 'SCATTER', 'GEM_GREEN', 'GEM_RED',
     'NECKLACE', 'GEM_BLUE', 'GEM_PURPLE', 'GEM_GREEN', 'GEM_RED', 'GOBLET', 'GEM_BLUE', 'RING', 'GEM_PURPLE', 'GEM_GREEN'],
    // Reel 4
    ['GEM_PURPLE', 'GEM_BLUE', 'RING', 'GEM_GREEN', 'GEM_RED', 'NECKLACE', 'GEM_PURPLE', 'GEM_BLUE', 'GOBLET', 'GEM_GREEN',
     'GEM_RED', 'GEM_PURPLE', 'WILD', 'GEM_BLUE', 'GEM_GREEN', 'CROWN', 'GEM_RED', 'GEM_PURPLE', 'GEM_BLUE', 'SCATTER',
     'GEM_GREEN', 'GEM_RED', 'NECKLACE', 'GEM_PURPLE', 'GEM_BLUE', 'GOBLET', 'GEM_GREEN', 'RING', 'GEM_RED', 'GEM_PURPLE'],
    // Reel 5
    ['GEM_RED', 'GEM_PURPLE', 'GOBLET', 'GEM_BLUE', 'GEM_GREEN', 'RING', 'GEM_RED', 'GEM_PURPLE', 'CROWN', 'GEM_BLUE',
     'GEM_GREEN', 'NECKLACE', 'GEM_RED', 'WILD', 'GEM_PURPLE', 'GEM_BLUE', 'GEM_GREEN', 'GEM_RED', 'SCATTER', 'GEM_PURPLE',
     'GEM_BLUE', 'GOBLET', 'GEM_GREEN', 'GEM_RED', 'NECKLACE', 'GEM_PURPLE', 'RING', 'GEM_BLUE', 'GEM_GREEN', 'GEM_RED']
  ],

  // Theme colors for UI
  theme: {
    primary: '#FFD700',
    secondary: '#8B0000',
    background: '#1a0a2e',
    accent: '#FF6B35',
    reelBackground: '#0d0520'
  }
};
