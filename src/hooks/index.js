/* ============================================================
   RICE TOKEN PLATFORM — Custom React Hooks
   Layer 4 of 7: Hooks
   Stateful logic extracted from UI components.
   Each hook is a single-responsibility unit.
   No JSX, no styles belong here — pure logic only.
   ============================================================ */

import { useState, useCallback, useReducer } from 'react';
import { WalletService, CertificateService, TransactionService } from '../services/blockchainService.js';
import { INITIAL_PRODUCTS, INITIAL_TRANSACTIONS, TOKEN, EMPTY_PRODUCT_FORM } from '../data/constants.js';

// ─────────────────────────────────────────────────────────────
// useToasts
// Manages a self-expiring notification queue.
// ─────────────────────────────────────────────────────────────
export function useToasts() {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, toast: add, removeToast: remove };
}

// ─────────────────────────────────────────────────────────────
// useWallet
// Manages wallet connection state and address.
// ─────────────────────────────────────────────────────────────
export function useWallet(onSuccess) {
  const [address,    setAddress]    = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [error,      setError]      = useState(null);

  const connect = useCallback(async () => {
    if (address) return;
    setConnecting(true);
    setError(null);
    try {
      const addr = await WalletService.connect();
      setAddress(addr);
      onSuccess?.(`Coinbase Wallet connected: ${WalletService.formatAddress(addr)}`);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setConnecting(false);
    }
  }, [address, onSuccess]);

  return {
    address,
    connecting,
    error,
    isConnected: !!address,
    displayAddress: WalletService.formatAddress(address),
    connect,
  };
}

// ─────────────────────────────────────────────────────────────
// useTokenBalance
// Tracks the user's RTC token balance.
// ─────────────────────────────────────────────────────────────
export function useTokenBalance(initial = TOKEN.INITIAL_BALANCE) {
  const [balance, setBalance] = useState(initial);

  const credit = useCallback((amount) => {
    setBalance(prev => prev + amount);
  }, []);

  const debit = useCallback((amount) => {
    setBalance(prev => Math.max(0, prev - amount));
  }, []);

  return { balance, credit, debit };
}

// ─────────────────────────────────────────────────────────────
// useTransactions
// Manages the transactions list and trade submission.
// ─────────────────────────────────────────────────────────────
export function useTransactions(initialData = INITIAL_TRANSACTIONS) {
  const [transactions, setTransactions] = useState(initialData);
  const [submitting,   setSubmitting]   = useState(false);

  const addTransaction = useCallback(async (tradeParams) => {
    setSubmitting(true);
    try {
      const draft     = TransactionService.build({
        ...tradeParams,
        existingCount: transactions.length,
      });
      const confirmed = await TransactionService.submit(draft);
      setTransactions(prev => [...prev, confirmed]);
      return confirmed;
    } finally {
      setSubmitting(false);
    }
  }, [transactions.length]);

  return { transactions, addTransaction, submitting };
}

// ─────────────────────────────────────────────────────────────
// useProducts
// Manages CRUD operations for rice products
// and blockchain certificate verification.
// ─────────────────────────────────────────────────────────────
export function useProducts(initialData = INITIAL_PRODUCTS) {
  const [products,  setProducts]  = useState(initialData);
  const [verifying, setVerifying] = useState(null); // productId | null

  const add = useCallback((formData) => {
    const newProduct = {
      id:          Date.now(),
      ...formData,
      price:       Number(formData.price),
      stock:       Number(formData.stock),
      verified:    false,
      txHash:      null,
      certDate:    null,
    };
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  }, []);

  const update = useCallback((id, formData) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, ...formData, price: Number(formData.price), stock: Number(formData.stock) }
          : p
      )
    );
  }, []);

  const remove = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const verify = useCallback(async (productId, onSuccess, onError) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setVerifying(productId);
    try {
      const result = await CertificateService.store({
        name:   product.name,
        origin: product.origin,
        price:  product.price,
      });
      setProducts(prev =>
        prev.map(p =>
          p.id === productId
            ? {
                ...p,
                verified: true,
                txHash:   result.txHash,
                certDate: new Date().toISOString().split('T')[0],
              }
            : p
        )
      );
      onSuccess?.(result);
    } catch (err) {
      onError?.(err);
    } finally {
      setVerifying(null);
    }
  }, [products]);

  return { products, setProducts, add, update, remove, verify, verifying };
}

// ─────────────────────────────────────────────────────────────
// useProductForm
// Manages the add/edit product modal form state.
// ─────────────────────────────────────────────────────────────
export function useProductForm() {
  const [isOpen,  setIsOpen]  = useState(false);
  const [editing, setEditing] = useState(null);   // product | null
  const [form,    setForm]    = useState(EMPTY_PRODUCT_FORM);

  const openAdd = useCallback(() => {
    setEditing(null);
    setForm(EMPTY_PRODUCT_FORM);
    setIsOpen(true);
  }, []);

  const openEdit = useCallback((product) => {
    setEditing(product);
    setForm({
      name:        product.name,
      origin:      product.origin,
      price:       product.price,
      stock:       product.stock,
      category:    product.category,
      description: product.description,
    });
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setEditing(null);
    setForm(EMPTY_PRODUCT_FORM);
  }, []);

  const updateField = useCallback((field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const isValid = form.name.trim() && form.origin.trim() && form.price;

  return { isOpen, editing, form, openAdd, openEdit, close, updateField, isValid };
}

// ─────────────────────────────────────────────────────────────
// useTransactionFilters
// Manages filtering, sorting, and pagination for transactions.
// ─────────────────────────────────────────────────────────────
export function useTransactionFilters(transactions, perPage = 6) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort,   setSort]   = useState('date-desc');
  const [page,   setPage]   = useState(1);

  // Apply filters
  let data = [...transactions];
  if (filter !== 'All') data = data.filter(t => t.type === filter);
  if (search)           data = data.filter(t =>
    t.product.toLowerCase().includes(search.toLowerCase()) ||
    t.id.toLowerCase().includes(search.toLowerCase())
  );

  // Apply sort
  data.sort((a, b) => {
    switch (sort) {
      case 'date-desc':   return new Date(b.date) - new Date(a.date);
      case 'date-asc':    return new Date(a.date) - new Date(b.date);
      case 'amount-desc': return b.total - a.total;
      case 'amount-asc':  return a.total - b.total;
      default:            return 0;
    }
  });

  const totalPages = Math.ceil(data.length / perPage);
  const paginated  = data.slice((page - 1) * perPage, page * perPage);

  const onSearch = useCallback((value) => { setSearch(value); setPage(1); }, []);
  const onFilter = useCallback((value) => { setFilter(value); setPage(1); }, []);

  return {
    search, filter, sort, page,
    filtered:    data,
    paginated,
    totalPages,
    totalResults: data.length,
    setSearch:   onSearch,
    setFilter:   onFilter,
    setSort,
    setPage,
  };
}

// ─────────────────────────────────────────────────────────────
// useAnalytics
// Computes derived analytics data from raw transactions/products.
// ─────────────────────────────────────────────────────────────
export function useAnalytics(transactions, products) {
  const totalVolume = transactions.reduce((s, t) => s + t.total, 0);
  const totalBuy    = transactions.filter(t => t.type === 'BUY').reduce((s, t)  => s + t.total, 0);
  const totalSell   = transactions.filter(t => t.type === 'SELL').reduce((s, t) => s + t.total, 0);

  const byProduct = products
    .map(p => ({
      name:   p.name.split(' ')[0],
      volume: transactions.filter(t => t.product === p.name).reduce((s, t) => s + t.total, 0),
      count:  transactions.filter(t => t.product === p.name).length,
    }))
    .sort((a, b) => b.volume - a.volume);

  const topProduct    = byProduct[0];
  const highestValue  = products.reduce((a, b) => (a.price > b.price ? a : b), products[0] || {});

  const pieData = [
    { name: 'Buy',  value: totalBuy },
    { name: 'Sell', value: totalSell },
  ];

  // Deterministic chart data seeded from transaction counts
  const barData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
    day,
    buy:  (transactions.filter(t => t.type === 'BUY').length  * (i + 1) * 2 + (i * 47 % 100)),
    sell: (transactions.filter(t => t.type === 'SELL').length * (i + 1)     + (i * 31 % 80)),
  }));

  const areaData = barData; // reuse same shape for area chart

  return { totalVolume, totalBuy, totalSell, byProduct, topProduct, highestValue, pieData, barData, areaData };
}

// ─────────────────────────────────────────────────────────────
// useRewards
// Computes the user's reward points, level, and achievement status.
// ─────────────────────────────────────────────────────────────
export function useRewards(transactions, tokens, products) {
  const totalTokensTraded = transactions.reduce((s, t) => s + t.tokens, 0);
  const points            = Math.floor(totalTokensTraded / 10);

  // Determine level
  const LEVELS = [
    { label: '🐣 Seedling',    max: 100  },
    { label: '🌱 Grower',     max: 500  },
    { label: '🌾 Farmer',     max: 1500 },
    { label: '🥈 Trader',     max: 3000 },
    { label: '🏆 Rice Baron', max: 5000 },
  ];
  const currentLevel = LEVELS.find(l => points < l.max) || LEVELS[LEVELS.length - 1];
  const nextMax      = currentLevel.max;
  const progress     = Math.min(100, (points / nextMax) * 100);

  // Compute which achievements are unlocked
  const enrichedAchievements = (achievements) =>
    achievements.map(a => ({
      ...a,
      unlocked: a.condition(transactions, tokens, products),
    }));

  const stats = {
    totalTokensTraded,
    totalTransactions: transactions.length,
    buyCount:          transactions.filter(t => t.type === 'BUY').length,
    sellCount:         transactions.filter(t => t.type === 'SELL').length,
  };

  return { points, currentLevel: currentLevel.label, nextMax, progress, stats, enrichedAchievements };
}
