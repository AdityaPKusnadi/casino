/**
 * Sweet Candy Bonanza - Pragmatic-style cluster pays slot
 * 6x5 grid, cluster pays (no paylines), high volatility
 * Features: Tumbling Reels, Free Spins with Multiplier, Scatter Pays
 */

module.exports = {
  id: 'sweet-candy-bonanza',
  name: 'Sweet Candy Bonanza',
  description: 'A candy-filled adventure with cluster pays and tumbling reels! Multiplier bombs during free spins can lead to epic wins!',
  provider: 'OpenSlots',
  category: 'video-slots',
  tags: ['candy', 'cluster', 'tumble', 'multiplier-bombs'],
  rows: 5,
  volatility: 'high',
  rtp: 96.48,
  minBet: 0.20,
  maxBet: 100,
  defaultBet: 0.20,

  wildSymbol: null, // No wilds in this game
  scatterSymbol: 'SCATTER',
  scatterMinCount: 4,
  freeSpinsMap: { 4: 10, 5: 12, 6: 15 },
  freeSpinMultiplier: 1,

  features: {
    cascade: true,
    cascadeMultiplier: false,
    maxCascades: 20,
    clusterPays: true,
    multiplierBombs: true,
    anteBet: true
  },

  // Cluster pay - minimum 8 matching symbols anywhere on grid
  clusterMinCount: 8,

  symbols: [
    {
      id: 'HEART_CANDY',
      name: 'Heart Candy',
      pays: { 8: 10, 10: 25, 12: 50, 15: 100, 20: 500 },
      clusterPays: true,
      weight: 3
    },
    {
      id: 'BLUE_CANDY',
      name: 'Blue Candy',
      pays: { 8: 8, 10: 20, 12: 40, 15: 80, 20: 400 },
      clusterPays: true,
      weight: 4
    },
    {
      id: 'GREEN_CANDY',
      name: 'Green Candy',
      pays: { 8: 5, 10: 15, 12: 30, 15: 60, 20: 250 },
      clusterPays: true,
      weight: 5
    },
    {
      id: 'ORANGE_CANDY',
      name: 'Orange Candy',
      pays: { 8: 4, 10: 12, 12: 25, 15: 50, 20: 200 },
      clusterPays: true,
      weight: 5
    },
    {
      id: 'PURPLE_LOLLIPOP',
      name: 'Purple Lollipop',
      pays: { 8: 2, 10: 5, 12: 15, 15: 30, 20: 100 },
      clusterPays: true,
      weight: 8
    },
    {
      id: 'GREEN_LOLLIPOP',
      name: 'Green Lollipop',
      pays: { 8: 1.5, 10: 4, 12: 12, 15: 25, 20: 80 },
      clusterPays: true,
      weight: 8
    },
    {
      id: 'RED_DROP',
      name: 'Red Fruit Drop',
      pays: { 8: 1, 10: 3, 12: 10, 15: 20, 20: 60 },
      clusterPays: true,
      weight: 10
    },
    {
      id: 'BLUE_DROP',
      name: 'Blue Fruit Drop',
      pays: { 8: 0.8, 10: 2, 12: 8, 15: 15, 20: 50 },
      clusterPays: true,
      weight: 10
    },
    {
      id: 'SCATTER',
      name: 'Candy Scatter',
      pays: {},
      scatterPays: { 4: 3, 5: 5, 6: 100 },
      weight: 2,
      isScatter: true
    }
  ],

  // For cluster pays, we use "all positions" evaluation instead of traditional paylines
  // Paylines are set to cover rows for scatter evaluation
  paylines: [
    [0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2],
    [3, 3, 3, 3, 3, 3],
    [4, 4, 4, 4, 4, 4],
  ],

  reels: [
    // 6 reels for 6x5 grid
    ['RED_DROP', 'BLUE_DROP', 'HEART_CANDY', 'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'ORANGE_CANDY', 'RED_DROP', 'BLUE_DROP',
     'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'RED_DROP', 'BLUE_CANDY', 'GREEN_LOLLIPOP', 'BLUE_DROP', 'RED_DROP', 'SCATTER',
     'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'RED_DROP', 'BLUE_DROP', 'ORANGE_CANDY', 'GREEN_LOLLIPOP', 'RED_DROP', 'BLUE_DROP',
     'PURPLE_LOLLIPOP', 'GREEN_CANDY', 'RED_DROP', 'HEART_CANDY', 'BLUE_DROP', 'GREEN_LOLLIPOP'],
    ['BLUE_DROP', 'RED_DROP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'BLUE_CANDY', 'BLUE_DROP', 'RED_DROP',
     'HEART_CANDY', 'GREEN_LOLLIPOP', 'BLUE_DROP', 'ORANGE_CANDY', 'PURPLE_LOLLIPOP', 'RED_DROP', 'BLUE_DROP', 'SCATTER',
     'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'BLUE_DROP', 'RED_DROP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'BLUE_DROP', 'RED_DROP',
     'GREEN_LOLLIPOP', 'BLUE_CANDY', 'BLUE_DROP', 'GREEN_CANDY', 'RED_DROP', 'PURPLE_LOLLIPOP'],
    ['GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'BLUE_CANDY', 'RED_DROP', 'BLUE_DROP', 'HEART_CANDY', 'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP',
     'ORANGE_CANDY', 'RED_DROP', 'GREEN_LOLLIPOP', 'GREEN_CANDY', 'BLUE_DROP', 'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'SCATTER',
     'RED_DROP', 'BLUE_DROP', 'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'BLUE_CANDY', 'RED_DROP', 'GREEN_LOLLIPOP', 'BLUE_DROP',
     'PURPLE_LOLLIPOP', 'ORANGE_CANDY', 'GREEN_LOLLIPOP', 'HEART_CANDY', 'RED_DROP', 'BLUE_DROP'],
    ['PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'ORANGE_CANDY', 'BLUE_DROP', 'RED_DROP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP',
     'BLUE_CANDY', 'BLUE_DROP', 'PURPLE_LOLLIPOP', 'HEART_CANDY', 'RED_DROP', 'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'SCATTER',
     'BLUE_DROP', 'RED_DROP', 'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'ORANGE_CANDY', 'BLUE_DROP', 'PURPLE_LOLLIPOP', 'RED_DROP',
     'GREEN_LOLLIPOP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'BLUE_CANDY', 'BLUE_DROP', 'RED_DROP'],
    ['RED_DROP', 'BLUE_DROP', 'HEART_CANDY', 'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'ORANGE_CANDY', 'RED_DROP', 'BLUE_DROP',
     'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'RED_DROP', 'BLUE_CANDY', 'GREEN_LOLLIPOP', 'BLUE_DROP', 'SCATTER', 'RED_DROP',
     'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'RED_DROP', 'BLUE_DROP', 'ORANGE_CANDY', 'GREEN_LOLLIPOP', 'RED_DROP', 'BLUE_DROP',
     'PURPLE_LOLLIPOP', 'GREEN_CANDY', 'RED_DROP', 'HEART_CANDY', 'BLUE_DROP', 'GREEN_LOLLIPOP'],
    ['BLUE_DROP', 'RED_DROP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'GREEN_LOLLIPOP', 'HEART_CANDY', 'BLUE_DROP', 'RED_DROP',
     'BLUE_CANDY', 'GREEN_LOLLIPOP', 'BLUE_DROP', 'ORANGE_CANDY', 'PURPLE_LOLLIPOP', 'RED_DROP', 'SCATTER', 'BLUE_DROP',
     'GREEN_LOLLIPOP', 'PURPLE_LOLLIPOP', 'BLUE_DROP', 'RED_DROP', 'GREEN_CANDY', 'PURPLE_LOLLIPOP', 'BLUE_DROP', 'RED_DROP',
     'GREEN_LOLLIPOP', 'BLUE_CANDY', 'BLUE_DROP', 'ORANGE_CANDY', 'RED_DROP', 'PURPLE_LOLLIPOP']
  ],

  theme: {
    primary: '#FF69B4',
    secondary: '#9B59B6',
    background: '#2d1b4e',
    accent: '#FFD700',
    reelBackground: '#1a0f2e'
  }
};
