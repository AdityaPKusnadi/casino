# Open Slots Platform

A complete open-source slot game platform with 6 fully playable slot games, REST API, user management, and web-based frontend.

## Features

### Games (6 Slot Machines)
| Game | Style | Grid | Paylines | Volatility | RTP | Special Features |
|------|-------|------|----------|------------|-----|-----------------|
| **Gates of Fortune** | Pragmatic | 5x3 | 20 | High | 96.50% | Tumbling Reels, Cascade Multipliers |
| **Wolf Gold Rush** | Pragmatic | 5x3 | 25 | Medium-High | 96.20% | Stacked Wilds, Money Respin |
| **Sweet Candy Bonanza** | Pragmatic | 6x5 | Cluster | High | 96.48% | Cluster Pays, Multiplier Bombs |
| **Rise of Zeus** | Pragmatic | 5x4 | 30 | Medium-High | 96.45% | Expanding Wilds, Lightning Respin |
| **Pharaoh's Legacy** | EGT | 5x3 | 10 | Medium | 96.38% | Expanding Symbols, Jackpot Cards |
| **Blazing Fruits 7s** | EGT | 5x3 | 5 | Low-Medium | 96.04% | Gamble Feature, Jackpot Cards |
| **Lucky Dragon Fortune** | EGT | 5x3 | 15 | Medium | 96.15% | Hold Feature, Jackpot Cards |

### Platform Features
- **Provably Fair Engine** - Cryptographic random number generation with server/client seeds
- **Full REST API** - Complete API with JWT authentication
- **User System** - Registration, login, demo mode
- **Wallet System** - Balance management, deposits, withdrawals
- **Free Spins** - Scatter-triggered free spin sessions with re-triggers
- **Gamble Feature** - Double or nothing card game (EGT-style games)
- **Cascade/Tumble** - Winning symbols removed, new symbols fall
- **Auto Spin** - Automated spinning with configurable count
- **Admin Dashboard API** - User management, platform statistics, transaction history
- **Rate Limiting** - Configurable API rate limits
- **Responsive UI** - Works on desktop and mobile

## Quick Start

### Prerequisites
- Node.js 18+ (included with Laragon)

### Installation

```bash
# Clone or download to your web directory
cd /path/to/casino

# Install dependencies
npm install

# Start the server
npm start

# Or with hot-reload for development
npm run dev
```

### Access
- **Web Interface**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

## API Reference

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "player1",
  "password": "secure123",
  "email": "player@example.com"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "player1",
  "password": "secure123"
}
```

#### Demo Session (No Registration)
```http
POST /api/auth/demo
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "demo-a1b2c3d4",
    "username": "demo-a1b2c3d4",
    "balance": 10000,
    "currency": "USD"
  }
}
```

### Games

#### List All Games
```http
GET /api/games
GET /api/games?category=video-slots
GET /api/games?search=dragon
```

#### Get Game Details
```http
GET /api/games/gates-of-fortune
```

#### Spin
```http
POST /api/games/gates-of-fortune/spin
Authorization: Bearer <token>
Content-Type: application/json

{
  "betAmount": 0.20,
  "betLevel": 1,
  "clientSeed": "optional-client-seed"
}
```

Response:
```json
{
  "grid": [["GEM_RED", "CROWN", "WILD"], ["GEM_BLUE", ...], ...],
  "winningLines": [
    {
      "lineIndex": 0,
      "symbol": "CROWN",
      "matchCount": 3,
      "payout": 50,
      "win": 10.00
    }
  ],
  "totalWin": 10.00,
  "scatterResult": {
    "count": 2,
    "positions": [],
    "freeSpinsAwarded": 0
  },
  "balance": 9990.00,
  "transactionId": "uuid",
  "provablyFair": {
    "serverSeedHash": "sha256...",
    "clientSeed": "...",
    "nonce": 1234567890
  }
}
```

#### Free Spin
```http
POST /api/games/gates-of-fortune/free-spin
Authorization: Bearer <token>
Content-Type: application/json

{
  "sessionId": "free-spin-session-uuid"
}
```

#### Gamble
```http
POST /api/games/pharaohs-legacy/gamble
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 5.00,
  "choice": "red"
}
```

### Wallet

#### Get Balance
```http
GET /api/wallet/balance
Authorization: Bearer <token>
```

#### Deposit (Demo)
```http
POST /api/wallet/deposit
Authorization: Bearer <token>
Content-Type: application/json

{"amount": 1000}
```

#### Withdraw (Demo)
```http
POST /api/wallet/withdraw
Authorization: Bearer <token>
Content-Type: application/json

{"amount": 500}
```

#### Transaction History
```http
GET /api/wallet/transactions?page=1&limit=20
Authorization: Bearer <token>
```

### Admin (requires admin role)

#### Platform Statistics
```http
GET /api/admin/stats
Authorization: Bearer <admin-token>
```

#### List Users
```http
GET /api/admin/users?page=1&limit=20
Authorization: Bearer <admin-token>
```

#### Adjust User Balance
```http
PUT /api/admin/users/:userId/balance
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "amount": 500,
  "reason": "Bonus credit"
}
```

## Configuration

Edit `.env` file:

```env
PORT=3000                          # Server port
JWT_SECRET=your-secret-key         # JWT signing secret
DEFAULT_BALANCE=10000              # Starting balance for new users
MIN_BET=0.10                       # Global minimum bet
MAX_BET=1000                       # Global maximum bet
CURRENCY=USD                       # Display currency
RTP_TARGET=96.5                    # Target return to player %
RATE_LIMIT_WINDOW_MS=60000         # Rate limit time window
RATE_LIMIT_MAX_REQUESTS=100        # Max requests per window
CORS_ORIGIN=*                      # Allowed CORS origins
```

## Adding New Games

Create a new file in `games/` directory:

```javascript
module.exports = {
  id: 'my-new-game',
  name: 'My New Game',
  description: 'Description here',
  provider: 'OpenSlots',
  category: 'video-slots',
  rows: 3,
  volatility: 'medium',
  rtp: 96.5,
  minBet: 0.20,
  maxBet: 100,
  wildSymbol: 'WILD',
  scatterSymbol: 'SCATTER',
  freeSpinsMap: { 3: 10, 4: 15, 5: 20 },
  features: { cascade: false, gambleFeature: true },
  symbols: [
    { id: 'HIGH1', name: 'Premium Symbol', pays: { 3: 50, 4: 100, 5: 500 }, weight: 2 },
    // ... more symbols
  ],
  paylines: [
    [1, 1, 1, 1, 1],  // Middle row
    // ... more paylines
  ],
  reels: [
    ['HIGH1', 'LOW1', 'WILD', ...],  // Reel 1 strip
    // ... more reels
  ],
  theme: {
    primary: '#FFD700',
    secondary: '#8B0000',
    background: '#1a1a2e'
  }
};
```

Games are automatically loaded on server start.

## Architecture

```
casino/
├── server.js              # Express server & API routing
├── engine/
│   ├── SlotEngine.js      # Core slot machine engine
│   └── JsonDB.js          # JSON file database
├── games/
│   ├── index.js           # Game loader
│   ├── gates-of-fortune.js
│   ├── wolf-gold-rush.js
│   ├── sweet-candy-bonanza.js
│   ├── rise-of-zeus.js
│   ├── pharaohs-legacy.js
│   ├── blazing-fruits.js
│   └── lucky-dragon-fortune.js
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── games.js           # Game play routes
│   ├── wallet.js          # Wallet routes
│   └── admin.js           # Admin routes
├── middleware/
│   └── auth.js            # JWT auth middleware
├── public/
│   └── index.html         # Single-page frontend
├── data/                  # Database storage (auto-created)
├── scripts/
│   ├── seed.js            # Database seeder
│   └── test-games.js      # Game testing script
├── .env                   # Environment config
├── package.json
└── README.md
```

## Provably Fair

Each spin generates a provably fair result:
1. Server generates a random seed (revealed after session)
2. Client can provide their own seed
3. A nonce ensures uniqueness
4. HMAC-SHA256 hash determines reel positions
5. After a session, the server seed is revealed so players can verify results

## License

MIT License - Free to use, modify and distribute.

## Disclaimer

This is an open-source educational/entertainment platform. It uses virtual currency only. Not intended for real-money gambling. Comply with all applicable laws and regulations in your jurisdiction.
