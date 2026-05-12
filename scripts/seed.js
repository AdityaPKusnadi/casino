/**
 * Database Seeder - Creates admin user and initial data
 */

require('dotenv').config();
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const JsonDB = require('../engine/JsonDB');

async function seed() {
  const dbPath = process.env.DB_PATH || './data/casino.db.json';
  const db = new JsonDB(path.resolve(dbPath));
  const users = db.collection('users');

  // Create admin user
  const adminExists = users.findOne({ username: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    users.insert({
      id: uuidv4(),
      username: 'admin',
      displayName: 'Administrator',
      email: 'admin@openslots.local',
      password: hashedPassword,
      balance: 999999,
      currency: process.env.CURRENCY || 'USD',
      role: 'admin',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      stats: {
        totalBets: 0,
        totalWins: 0,
        totalWagered: 0,
        totalWon: 0,
        biggestWin: 0,
        gamesPlayed: {}
      }
    });
    console.log('Admin user created: admin / admin123');
  } else {
    console.log('Admin user already exists');
  }

  // Create test player
  const testExists = users.findOne({ username: 'testplayer' });
  if (!testExists) {
    const hashedPassword = await bcrypt.hash('test123', 10);
    users.insert({
      id: uuidv4(),
      username: 'testplayer',
      displayName: 'Test Player',
      email: 'test@openslots.local',
      password: hashedPassword,
      balance: parseFloat(process.env.DEFAULT_BALANCE) || 10000,
      currency: process.env.CURRENCY || 'USD',
      role: 'player',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      stats: {
        totalBets: 0,
        totalWins: 0,
        totalWagered: 0,
        totalWon: 0,
        biggestWin: 0,
        gamesPlayed: {}
      }
    });
    console.log('Test player created: testplayer / test123');
  } else {
    console.log('Test player already exists');
  }

  console.log('\nSeeding complete!');
  console.log(`Database: ${path.resolve(dbPath)}`);
}

seed().catch(console.error);
