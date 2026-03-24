/* ============================================================
   RICE TOKEN PLATFORM — App.jsx (Root Orchestrator)
   
   This file's only job is to wire the 7 layers together.
   It holds application-level state and passes it down.
   It contains zero styles, zero UI, zero business logic.
   
   Dependency graph (each layer imports only from layers below it):
   
   App.jsx
     └── Layout  (AppShell, Sidebar, Topbar)
           └── Pages  (Dashboard, RiceProducts, etc.)
                 └── Components  (Modal, Badge, Button, etc.)
                       └── Hooks  (useWallet, useProducts, etc.)
                             └── Services  (blockchainService.js)
                                   └── Data  (constants.js)
                                         └── Styles  (globals.css)
   ============================================================ */

import './styles/globals.css';

import { useState, useCallback } from 'react';

// Layer 7: Layout
import { AppShell } from './layout/AppShell.jsx';

// Layer 6: Pages
import Dashboard from './pages/Dashboard.jsx';
import RiceProducts from './pages/RiceProducts.jsx';
import TransactionHistory from './pages/TransactionHistory.jsx';
import { Analytics, Rewards, Leaderboard } from './pages/AnalyticsRewardsLeaderboard.jsx';

// Layer 5: Components (ToastContainer lives at app root)
import { ToastContainer } from './components/ui/index.jsx';

// Layer 4: Hooks
import {
  useToasts,
  useWallet,
  useTokenBalance,
  useTransactions,
  useProducts,
  useProductForm,
  useAnalytics,
  useRewards,
} from './hooks/index.js';

// Layer 2: Data
import { ACHIEVEMENTS } from './data/constants.js';

// ─────────────────────────────────────────────────────────────

export default function App() {
  // ── Page routing (no router dep needed at MVP scale) ────────
  const [currentPage, setCurrentPage] = useState('dashboard');

  // ── Toast notifications ─────────────────────────────────────
  const { toasts, toast } = useToasts();

  // ── Wallet ──────────────────────────────────────────────────
  const wallet = useWallet(useCallback(
    (msg) => toast(msg, 'success'),
    [toast]
  ));

  // ── Token balance ────────────────────────────────────────────
  const { balance, credit, debit } = useTokenBalance();

  // ── Transactions ─────────────────────────────────────────────
  const { transactions, addTransaction } = useTransactions();

  // ── Products + Form ─────────────────────────────────────────
  const { products, add, update, remove, verify, verifying } = useProducts();
  const formState = useProductForm();

  // ── Derived data ─────────────────────────────────────────────
  const analytics = useAnalytics(transactions, products);
  const rewardData = useRewards(transactions, balance, products);

  // ── Trade handler ─────────────────────────────────────────────
  // Bridges QuickTradePanel → useTransactions + useTokenBalance
  const handleTrade = useCallback(async ({ type, product, tokens, price }) => {
    if (!wallet.isConnected) {
      toast('Connect your wallet first', 'error');
      return;
    }
    const tx = await addTransaction({
      type, product, tokens, price,
      walletAddress: wallet.address,
    });
    type === 'BUY' ? credit(tokens) : debit(tokens);
    toast(`${type} order confirmed: ${tokens} × ${product}`, 'success');
    return tx;
  }, [wallet, addTransaction, credit, debit, toast]);

  // ── Product action handlers ───────────────────────────────────
  const handleAddProduct = useCallback((form) => {
    add(form);
    toast('Product added successfully', 'success');
  }, [add, toast]);

  const handleUpdateProduct = useCallback((id, form) => {
    update(id, form);
    toast('Product updated', 'success');
  }, [update, toast]);

  const handleDeleteProduct = useCallback((id) => {
    remove(id);
    toast('Product deleted', 'info');
  }, [remove, toast]);

  const handleVerifyProduct = useCallback(async (productId) => {
    toast('Connecting to Base Sepolia…', 'info');
    await verify(
      productId,
      (result) => toast(`✅ Certificate stored on-chain! Block #${result.blockNumber}`, 'success'),
      ()       => toast('Blockchain verification failed', 'error'),
    );
  }, [verify, toast]);

  // ── Achievement computation ───────────────────────────────────
  const enrichedAchievements = rewardData.enrichedAchievements(ACHIEVEMENTS);

  // ── Page renderer ─────────────────────────────────────────────
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            tokens={balance}
            transactions={transactions}
            products={products}
            analytics={analytics}
            onTrade={handleTrade}
            walletConnected={wallet.isConnected}
          />
        );

      case 'products':
        return (
          <RiceProducts
            products={products}
            formState={formState}
            onAdd={handleAddProduct}
            onUpdate={handleUpdateProduct}
            onDelete={handleDeleteProduct}
            onVerify={handleVerifyProduct}
            verifying={verifying}
          />
        );

      case 'transactions':
        return <TransactionHistory transactions={transactions} />;

      case 'analytics':
        return <Analytics analytics={analytics} />;

      case 'rewards':
        return <Rewards rewardData={rewardData} achievements={enrichedAchievements} />;

      case 'leaderboard':
        return <Leaderboard transactions={transactions} />;

      default:
        return null;
    }
  };

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  return (
    <>
      {/* Global toast notifications */}
      <ToastContainer toasts={toasts} />

      {/* Application shell (sidebar + topbar + page slot) */}
      <AppShell
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        wallet={wallet}
        tokenBalance={balance}
      >
        {renderPage()}
      </AppShell>
    </>
  );
}
