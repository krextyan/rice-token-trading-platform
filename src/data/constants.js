/* ============================================================
   RICE TOKEN PLATFORM — Data Layer
   Layer 2 of 7: Data
   All constants, mock data, and static configuration.
   No logic, no side effects — pure data declarations only.
   ============================================================ */

// ── Blockchain Config ─────────────────────────────────────────
export const BLOCKCHAIN = {
  NETWORK_NAME:   'Base Sepolia',
  CHAIN_ID:       84532,
  CHAIN_ID_HEX:   '0x14A34',
  RPC_URL:        'https://sepolia.base.org',
  EXPLORER_URL:   'https://sepolia.basescan.org',
  CURRENCY:       'ETH',
  CONTRACT_ADDRESS: '0xYourDeployedContractAddressHere',
};

// ── Token Config ──────────────────────────────────────────────
export const TOKEN = {
  SYMBOL:        'RTC',
  NAME:          'Rice Token',
  DECIMALS:      0,
  INITIAL_BALANCE: 5280,
};

// ── App Navigation ────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',     icon: '⬡', section: 'MAIN' },
  { id: 'products',     label: 'Rice Products', icon: '🌾', section: 'MAIN' },
  { id: 'transactions', label: 'Transactions',  icon: '📋', section: 'MAIN' },
  { id: 'analytics',    label: 'Analytics',     icon: '📊', section: 'EXPLORE' },
  { id: 'rewards',      label: 'Rewards',       icon: '🏅', section: 'EXPLORE' },
  { id: 'leaderboard',  label: 'Leaderboard',   icon: '🏆', section: 'EXPLORE', badge: '🔥' },
];

// ── Mock Wallet ───────────────────────────────────────────────
export const MOCK_WALLET_ADDRESS = '0x3f5CE5FBFe3E9af3971dD833D26bA9b5C936f0bE';

// ── Mock Blockchain Tx Hashes ─────────────────────────────────
export const MOCK_TX_HASHES = [
  '0xa1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
  '0xdeadbeef1234567890abcdef1234567890abcdef1234567890abcdef12345678',
  '0x9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba',
  '0xfeedface1234567890abcdef1234567890abcdef1234567890abcdef12345678',
  '0xc0ffee991234567890abcdef1234567890abcdef1234567890abcdef12345678',
];

// ── Initial Rice Products ─────────────────────────────────────
export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Milagrosa Premium',
    origin: 'Nueva Ecija, PH',
    price: 52,
    stock: 1200,
    category: 'Premium',
    description: 'Long grain, aromatic heritage rice',
    verified: true,
    txHash: MOCK_TX_HASHES[0],
    certDate: '2025-01-15',
  },
  {
    id: 2,
    name: 'Sinandomeng Gold',
    origin: 'Pampanga, PH',
    price: 48,
    stock: 950,
    category: 'Premium',
    description: 'Classic Philippine all-purpose rice',
    verified: true,
    txHash: MOCK_TX_HASHES[1],
    certDate: '2025-01-20',
  },
  {
    id: 3,
    name: 'Dinorado Reserve',
    origin: 'Mindanao, PH',
    price: 65,
    stock: 600,
    category: 'Specialty',
    description: 'Rare sweet-scented heirloom variety',
    verified: true,
    txHash: MOCK_TX_HASHES[2],
    certDate: '2025-02-01',
  },
  {
    id: 4,
    name: 'C4 Standard',
    origin: 'Central Luzon, PH',
    price: 38,
    stock: 3000,
    category: 'Standard',
    description: 'High-yielding everyday white rice',
    verified: false,
    txHash: null,
    certDate: null,
  },
  {
    id: 5,
    name: 'Black Rice Elite',
    origin: 'Ifugao, PH',
    price: 95,
    stock: 300,
    category: 'Specialty',
    description: 'Antioxidant-rich traditional Ifugao rice',
    verified: true,
    txHash: MOCK_TX_HASHES[3],
    certDate: '2025-02-10',
  },
];

// ── Initial Transactions ──────────────────────────────────────
export const INITIAL_TRANSACTIONS = [
  { id: 'TXN-001', type: 'BUY',  product: 'Milagrosa Premium',  tokens: 50,  price: 52, total: 2600, date: '2025-03-10', time: '09:14:22', status: 'Confirmed', user: 'alice.eth' },
  { id: 'TXN-002', type: 'SELL', product: 'Sinandomeng Gold',   tokens: 30,  price: 48, total: 1440, date: '2025-03-10', time: '11:30:05', status: 'Confirmed', user: 'bob.wallet' },
  { id: 'TXN-003', type: 'BUY',  product: 'Dinorado Reserve',   tokens: 20,  price: 65, total: 1300, date: '2025-03-11', time: '14:22:41', status: 'Confirmed', user: 'carol.base' },
  { id: 'TXN-004', type: 'BUY',  product: 'Black Rice Elite',   tokens: 10,  price: 95, total:  950, date: '2025-03-12', time: '08:55:17', status: 'Confirmed', user: 'dave.eth' },
  { id: 'TXN-005', type: 'SELL', product: 'C4 Standard',        tokens: 100, price: 38, total: 3800, date: '2025-03-12', time: '16:40:09', status: 'Confirmed', user: 'alice.eth' },
  { id: 'TXN-006', type: 'BUY',  product: 'Milagrosa Premium',  tokens: 75,  price: 52, total: 3900, date: '2025-03-13', time: '10:05:33', status: 'Confirmed', user: 'eve.coinbase' },
  { id: 'TXN-007', type: 'BUY',  product: 'Sinandomeng Gold',   tokens: 40,  price: 48, total: 1920, date: '2025-03-14', time: '13:18:52', status: 'Pending',   user: 'frank.eth' },
  { id: 'TXN-008', type: 'SELL', product: 'Dinorado Reserve',   tokens: 15,  price: 65, total:  975, date: '2025-03-15', time: '09:47:28', status: 'Confirmed', user: 'grace.base' },
];

// ── Leaderboard Data ──────────────────────────────────────────
export const LEADERBOARD_DATA = [
  { rank: 1, name: 'alice.eth',    tokens: 12500, points: 4200, trades: 48, badge: '🌾 Rice Baron' },
  { rank: 2, name: 'carol.base',   tokens:  9800, points: 3150, trades: 35, badge: '💎 Diamond Farmer' },
  { rank: 3, name: 'dave.eth',     tokens:  8200, points: 2890, trades: 29, badge: '🏆 Gold Trader' },
  { rank: 4, name: 'eve.coinbase', tokens:  6500, points: 2100, trades: 22, badge: '🥈 Silver Dealer' },
  { rank: 5, name: 'frank.eth',    tokens:  4200, points: 1450, trades: 15, badge: '🌱 Growing Trader' },
  { rank: 6, name: 'grace.base',   tokens:  3100, points:  980, trades: 11, badge: '🌱 Growing Trader' },
  { rank: 7, name: 'bob.wallet',   tokens:  1800, points:  620, trades:  7, badge: '🐣 Seedling' },
];

// ── Achievements Config ───────────────────────────────────────
export const ACHIEVEMENTS = [
  { id: 1, title: 'First Trade',       desc: 'Complete your first transaction',   icon: '🎯', points: 50,  condition: (tx) => tx.length >= 1 },
  { id: 2, title: 'Token Collector',   desc: 'Hold 1,000+ rice tokens',           icon: '💰', points: 100, condition: (_, tokens) => tokens >= 1000 },
  { id: 3, title: 'Blockchain Pioneer',desc: 'Verify a product on-chain',         icon: '⛓️', points: 200, condition: (_, __, products) => products.some(p => p.verified) },
  { id: 4, title: 'Trading Streak',    desc: 'Complete 5 trades in a row',        icon: '🔥', points: 150, condition: (tx) => tx.length >= 5 },
  { id: 5, title: 'Whale Status',      desc: 'Trade 10,000+ tokens total',        icon: '🐋', points: 500, condition: (tx) => tx.reduce((s, t) => s + t.tokens, 0) >= 10000 },
  { id: 6, title: 'Certified Expert',  desc: 'Verify 3 rice products on-chain',   icon: '🏅', points: 300, condition: (_, __, products) => products.filter(p => p.verified).length >= 3 },
];

// ── Reward Levels ─────────────────────────────────────────────
export const REWARD_LEVELS = [
  { label: '🐣 Seedling',    min: 0,    max: 100,  color: '#5a6472' },
  { label: '🌱 Grower',     min: 100,  max: 500,  color: '#00b87a' },
  { label: '🌾 Farmer',     min: 500,  max: 1500, color: '#00e5a0' },
  { label: '🥈 Trader',     min: 1500, max: 3000, color: '#4d9fff' },
  { label: '🏆 Rice Baron', min: 3000, max: 5000, color: '#ffb547' },
];

// ── Product Categories ────────────────────────────────────────
export const PRODUCT_CATEGORIES = ['Premium', 'Standard', 'Specialty'];

// ── Empty Form Template ───────────────────────────────────────
export const EMPTY_PRODUCT_FORM = {
  name: '',
  origin: '',
  price: '',
  stock: '',
  category: 'Premium',
  description: '',
};

// ── Chart Day Labels ──────────────────────────────────────────
export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// ── Pagination ────────────────────────────────────────────────
export const TRANSACTIONS_PER_PAGE = 6;
