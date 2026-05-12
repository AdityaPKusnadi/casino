/**
 * Game Testing Script - Runs simulated spins to verify RTP and game mechanics
 */

const { loadGames } = require('../games');
const SlotEngine = require('../engine/SlotEngine');

const SPINS = 100000;

function testGame(gameId, config) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${config.name}`);
  console.log(`${'='.repeat(60)}`);
  console.log(`Grid: ${config.reels.length}x${config.rows} | Paylines: ${config.paylines.length} | Target RTP: ${config.rtp}%`);
  
  const engine = new SlotEngine(config);
  
  let totalWagered = 0;
  let totalWon = 0;
  let wins = 0;
  let scatterTriggers = 0;
  let biggestWin = 0;
  let biggestMultiplier = 0;
  const betAmount = config.minBet;
  const totalBet = betAmount * config.paylines.length;
  
  const symbolHits = {};
  
  for (let i = 0; i < SPINS; i++) {
    const result = engine.spin(betAmount);
    
    totalWagered += totalBet;
    totalWon += result.totalWin;
    
    if (result.totalWin > 0) {
      wins++;
      if (result.totalWin > biggestWin) {
        biggestWin = result.totalWin;
        biggestMultiplier = result.totalWin / totalBet;
      }
    }
    
    if (result.scatterResult.count >= (config.scatterMinCount || 3)) {
      scatterTriggers++;
    }
    
    // Track symbol hits
    for (const line of result.winningLines) {
      if (line.symbol) {
        symbolHits[line.symbol] = (symbolHits[line.symbol] || 0) + 1;
      }
    }
  }
  
  const actualRtp = (totalWon / totalWagered) * 100;
  const hitRate = (wins / SPINS) * 100;
  
  console.log(`\nResults over ${SPINS.toLocaleString()} spins:`);
  console.log(`  Total Wagered:     $${totalWagered.toFixed(2)}`);
  console.log(`  Total Won:         $${totalWon.toFixed(2)}`);
  console.log(`  Actual RTP:        ${actualRtp.toFixed(2)}%`);
  console.log(`  Hit Rate:          ${hitRate.toFixed(2)}%`);
  console.log(`  Biggest Win:       $${biggestWin.toFixed(2)} (${biggestMultiplier.toFixed(1)}x)`);
  console.log(`  Scatter Triggers:  ${scatterTriggers} (${(scatterTriggers/SPINS*100).toFixed(2)}%)`);
  
  console.log(`\n  Symbol Hit Frequency:`);
  const sortedHits = Object.entries(symbolHits).sort((a, b) => b[1] - a[1]);
  for (const [sym, count] of sortedHits) {
    const pct = (count / SPINS * 100).toFixed(2);
    console.log(`    ${sym.padEnd(20)} ${count.toString().padStart(6)} hits (${pct}%)`);
  }
  
  // RTP range check
  const rtpDiff = Math.abs(actualRtp - config.rtp);
  if (rtpDiff < 5) {
    console.log(`\n  ✓ RTP within acceptable range (±5% of target)`);
  } else {
    console.log(`\n  ✗ RTP deviation: ${rtpDiff.toFixed(2)}% from target - may need reel strip adjustment`);
  }
  
  return { gameId, actualRtp, hitRate, biggestMultiplier };
}

// Run tests
console.log('Open Slots Platform - Game Test Suite');
console.log(`Running ${SPINS.toLocaleString()} spins per game...\n`);

const games = loadGames();
const results = [];

for (const [id, config] of Object.entries(games)) {
  results.push(testGame(id, config));
}

// Summary
console.log(`\n${'='.repeat(60)}`);
console.log('SUMMARY');
console.log(`${'='.repeat(60)}`);
console.log('Game'.padEnd(25) + 'RTP'.padStart(10) + 'Hit Rate'.padStart(12) + 'Max Multi'.padStart(12));
console.log('-'.repeat(60));
for (const r of results) {
  console.log(
    r.gameId.padEnd(25) +
    `${r.actualRtp.toFixed(2)}%`.padStart(10) +
    `${r.hitRate.toFixed(2)}%`.padStart(12) +
    `${r.biggestMultiplier.toFixed(1)}x`.padStart(12)
  );
}
console.log(`\nDone! All ${Object.keys(games).length} games tested.`);
