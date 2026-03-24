/* ============================================================
   RICE TOKEN PLATFORM — Blockchain Service
   Layer 3 of 7: Services
   All blockchain interaction logic using ethers.js.
   In production: replace simulated delays with real calls.
   No React, no UI imports belong here — pure async logic only.
   ============================================================ */

import { BLOCKCHAIN, MOCK_WALLET_ADDRESS } from '../data/constants.js';

// ── Utility: Generate a mock-realistic tx hash ────────────────
const generateTxHash = () =>
  '0x' + Array.from({ length: 64 }, () =>
    '0123456789abcdef'[Math.floor(Math.random() * 16)]
  ).join('');

// ── Utility: Simulate network latency ────────────────────────
const simulateNetwork = (ms = 1500) =>
  new Promise(resolve => setTimeout(resolve, ms));

// ─────────────────────────────────────────────────────────────
// WalletService
// Responsible for: wallet connection, address retrieval,
// network switching. In production, use ethers.BrowserProvider.
// ─────────────────────────────────────────────────────────────
export const WalletService = {
  /**
   * Connect to Coinbase Wallet (or any injected EIP-1193 provider).
   * Production: window.ethereum.request({ method: 'eth_requestAccounts' })
   *             then switch to Base Sepolia chain.
   * @returns {Promise<string>} Connected wallet address
   */
  async connect() {
    await simulateNetwork(1500);

    // Production implementation (uncomment when deploying):
    //
    // if (!window.ethereum) throw new Error('No wallet found. Install Coinbase Wallet.');
    // const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    // await window.ethereum.request({
    //   method: 'wallet_switchEthereumChain',
    //   params: [{ chainId: BLOCKCHAIN.CHAIN_ID_HEX }],
    // });
    // return accounts[0];

    return MOCK_WALLET_ADDRESS;
  },

  /**
   * Get a short display version of a wallet address.
   * @param {string} address Full 0x address
   * @returns {string} e.g. "0x3f5C...f0bE"
   */
  formatAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  },
};

// ─────────────────────────────────────────────────────────────
// CertificateService
// Responsible for: storing rice product certificates on-chain,
// retrieving certificate data, and verifying certificate validity.
// ─────────────────────────────────────────────────────────────
export const CertificateService = {
  /**
   * Store a rice product certificate on Base Sepolia.
   * Calls the RiceCertificate.sol `storeCertificate()` function.
   *
   * Production implementation:
   *   const provider = new ethers.BrowserProvider(window.ethereum);
   *   const signer   = await provider.getSigner();
   *   const contract = new ethers.Contract(address, ABI, signer);
   *   const tx       = await contract.storeCertificate(name, origin, price);
   *   const receipt  = await tx.wait();
   *   return { txHash: receipt.hash, blockNumber: receipt.blockNumber };
   *
   * @param {{ name: string, origin: string, price: number }} certData
   * @returns {Promise<{ txHash: string, blockNumber: number, network: string }>}
   */
  async store(certData) {
    await simulateNetwork(2500);

    const txHash      = generateTxHash();
    const blockNumber = Math.floor(Math.random() * 900_000) + 12_000_000;

    return {
      txHash,
      blockNumber,
      network: BLOCKCHAIN.NETWORK_NAME,
      explorerUrl: `${BLOCKCHAIN.EXPLORER_URL}/tx/${txHash}`,
    };
  },

  /**
   * Verify a certificate exists on-chain by its transaction hash.
   * Production: query the contract's `verifyCertificate(certId)`.
   *
   * @param {string} txHash The blockchain transaction hash
   * @returns {Promise<{ valid: boolean, confirmations: number, timestamp: string }>}
   */
  async verify(txHash) {
    if (!txHash) return { valid: false, confirmations: 0, timestamp: null };
    await simulateNetwork(1200);

    return {
      valid:         true,
      confirmations: Math.floor(Math.random() * 50) + 10,
      timestamp:     new Date().toISOString(),
      network:       BLOCKCHAIN.NETWORK_NAME,
    };
  },

  /**
   * Retrieve full certificate data from the chain by cert ID.
   * Production: call contract.getCertificate(certId).
   *
   * @param {string} certId The on-chain certificate identifier
   * @returns {Promise<object>} Certificate data
   */
  async fetch(certId) {
    await simulateNetwork(1000);

    // Production:
    // const provider = new ethers.JsonRpcProvider(BLOCKCHAIN.RPC_URL);
    // const contract = new ethers.Contract(address, ABI, provider);
    // return await contract.getCertificate(certId);

    return { certId, valid: true, network: BLOCKCHAIN.NETWORK_NAME };
  },
};

// ─────────────────────────────────────────────────────────────
// TransactionService
// Responsible for: building transaction objects, calculating
// totals, and in production — submitting trade orders.
// ─────────────────────────────────────────────────────────────
export const TransactionService = {
  /**
   * Build a new transaction record.
   * @param {{ type, product, tokens, price, walletAddress, existingCount }} params
   * @returns {object} A complete transaction object
   */
  build({ type, product, tokens, price, walletAddress, existingCount }) {
    const id     = `TXN-${String(existingCount + 1).padStart(3, '0')}`;
    const now    = new Date();
    const date   = now.toISOString().split('T')[0];
    const time   = now.toTimeString().slice(0, 8);
    const user   = walletAddress
      ? WalletService.formatAddress(walletAddress)
      : 'you.eth';

    return {
      id,
      type,
      product,
      tokens,
      price,
      total:  tokens * price,
      date,
      time,
      status: 'Confirmed',
      user,
    };
  },

  /**
   * Simulate submitting a trade (buy/sell) to the backend.
   * Production: POST /api/transactions
   * @param {object} transaction
   * @returns {Promise<object>} Confirmed transaction
   */
  async submit(transaction) {
    await simulateNetwork(1200);
    return { ...transaction, status: 'Confirmed' };
  },
};
