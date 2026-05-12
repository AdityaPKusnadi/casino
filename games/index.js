/**
 * Game Loader - Loads all game configurations from the games directory
 */

const fs = require('fs');
const path = require('path');

function loadGames() {
  const gamesDir = path.join(__dirname);
  const games = {};

  const files = fs.readdirSync(gamesDir).filter(f => f.endsWith('.js') && f !== 'index.js');

  for (const file of files) {
    try {
      const config = require(path.join(gamesDir, file));
      if (config.id) {
        games[config.id] = config;
      }
    } catch (err) {
      console.error(`Failed to load game ${file}:`, err.message);
    }
  }

  return games;
}

module.exports = { loadGames };
