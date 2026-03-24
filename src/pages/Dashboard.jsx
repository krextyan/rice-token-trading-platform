/* ============================================================
   RICE TOKEN PLATFORM — Dashboard Page
   Layer 6 of 7: Pages
   Orchestrates page-level components and calls hooks.
   Uses data from props (passed down from App.jsx).
   ============================================================ */

import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Button, Select, Input, Badge, EmptyState, CHART_TOOLTIP_STYLE, CHART_AXIS_STYLE } from '../components/ui/index.jsx';
import { WEEK_DAYS } from '../data/constants.js';

// ── StatCard ──────────────────────────────────────────────────
function StatCard({ label, value, change, icon, accentStart, accentEnd }) {
  const isPositive = change?.startsWith('+');
  return (
    <div className="card" style={{ padding: 24, position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>
            {label}
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>
            {value}
          </div>
        </div>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: `${accentStart}15`,
          color: accentStart,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24
        }}>
          {icon}
        </div>
      </div>
      
      {change && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <span style={{ 
            color: isPositive ? 'var(--color-green)' : 'var(--color-red)',
            background: isPositive ? 'rgba(0,229,160,0.1)' : 'rgba(255,77,106,0.1)',
            padding: '4px 10px', borderRadius: 8, fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', gap: 4
          }}>
            {isPositive ? '↗' : '↘'} {change.replace(/[+-]/, '')}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>vs last week</span>
        </div>
      )}
    </div>
  );
}

// ── TradingChart ──────────────────────────────────────────────
function TradingChart({ data }) {
  return (
    <div className="card">
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Weekly Trading Activity</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>Buy vs Sell volume over 7 days</div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="buyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00e5a0" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00e5a0" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="sellGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff4d6a" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#ff4d6a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="day" {...CHART_AXIS_STYLE} />
          <YAxis {...CHART_AXIS_STYLE} />
          <Tooltip {...CHART_TOOLTIP_STYLE} />
          <Area type="monotone" dataKey="buy"  stroke="#00e5a0" strokeWidth={2} fill="url(#buyGrad)"  name="Buy" />
          <Area type="monotone" dataKey="sell" stroke="#ff4d6a" strokeWidth={2} fill="url(#sellGrad)" name="Sell" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── QuickTradePanel ───────────────────────────────────────────
function QuickTradePanel({ products, onTrade, walletConnected }) {
  const [tradeType,        setTradeType]        = useState('BUY');
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [amount,           setAmount]           = useState('');
  const [loading,          setLoading]          = useState(false);

  const selectedProduct = products.find(p => p.id === Number(selectedProductId));
  const estimatedTotal  = selectedProduct ? (Number(amount) || 0) * selectedProduct.price : 0;

  const handleSubmit = async () => {
    if (!amount || Number(amount) <= 0 || !selectedProduct) return;
    setLoading(true);
    await onTrade({
      type:    tradeType,
      product: selectedProduct.name,
      tokens:  Number(amount),
      price:   selectedProduct.price,
    });
    setAmount('');
    setLoading(false);
  };

  return (
    <div className="card">
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Quick Trade</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Buy or sell rice tokens instantly</div>

      {/* Trade type tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
        {['BUY', 'SELL'].map(type => (
          <button
            key={type}
            onClick={() => setTradeType(type)}
            style={{
              flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
              border: `1px solid ${tradeType === type
                ? (type === 'BUY' ? 'rgba(0,229,160,0.3)' : 'rgba(255,77,106,0.3)')
                : 'var(--border-subtle)'}`,
              background: tradeType === type
                ? (type === 'BUY' ? 'rgba(0,229,160,0.1)' : 'rgba(255,77,106,0.1)')
                : 'var(--bg-raised)',
              color: tradeType === type
                ? (type === 'BUY' ? 'var(--color-green)' : 'var(--color-red)')
                : 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 13,
              cursor: 'pointer', transition: 'all var(--transition-base)',
            }}
          >
            {type === 'BUY' ? '🌱 Buy' : '💱 Sell'}
          </button>
        ))}
      </div>

      <div className="form-group">
        <label className="label">Rice Product</label>
        <Select value={selectedProductId} onChange={setSelectedProductId} style={{ fontWeight: 600 }}>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name} — ₱{p.price}/token</option>
          ))}
        </Select>
      </div>

      <div className="form-group">
        <label className="label">Token Amount</label>
        <Input type="number" placeholder="0" value={amount} onChange={setAmount} style={{ fontWeight: 600 }} />
      </div>

      {estimatedTotal > 0 && (
        <div style={{ background: 'var(--bg-raised)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 14, fontSize: 13 }}>
          <span style={{ color: 'var(--text-muted)' }}>Estimated Total: </span>
          <span style={{ fontWeight: 700, color: tradeType === 'BUY' ? 'var(--color-green)' : 'var(--color-red)' }}>
            ₱{estimatedTotal.toLocaleString()}
          </span>
        </div>
      )}

      <Button
        variant={tradeType === 'BUY' ? 'primary' : 'danger'}
        fullWidth
        loading={loading}
        disabled={!amount || Number(amount) <= 0}
        onClick={handleSubmit}
        style={tradeType === 'BUY' ? {} : { background: 'var(--color-red)', color: '#fff', border: 'none' }}
      >
        {tradeType === 'BUY' ? '🌱 Buy Tokens' : '💱 Sell Tokens'}
      </Button>

      {!walletConnected && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
          Connect wallet to trade
        </div>
      )}
    </div>
  );
}

// ── RecentTransactions ────────────────────────────────────────
function RecentTransactions({ transactions }) {
  const recent = transactions.slice(-5).reverse();

  return (
    <div className="card">
      <div className="section-title">Recent Transactions</div>
      {recent.length === 0
        ? <EmptyState icon="📋" message="No transactions yet" />
        : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Type</th><th>Product</th><th>Tokens</th><th>Total</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(tx => (
                  <tr key={tx.id}>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{tx.id}</span></td>
                    <td><Badge variant={tx.type === 'BUY' ? 'green' : 'red'}>{tx.type}</Badge></td>
                    <td style={{ fontWeight: 600 }}>{tx.product}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{tx.tokens}</td>
                    <td style={{ fontWeight: 700, color: tx.type === 'BUY' ? 'var(--color-green)' : 'var(--color-red)' }}>₱{tx.total.toLocaleString()}</td>
                    <td><Badge variant={tx.status === 'Confirmed' ? 'green' : 'amber'}>{tx.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}

// ── Dashboard (Page Export) ───────────────────────────────────
export default function Dashboard({ tokens, transactions, products, analytics, onTrade, walletConnected }) {
  const stats = [
    { label: 'Token Balance',  value: tokens.toLocaleString(),                change: '+12.4%', icon: '🌾', accentStart: '#00e5a0', accentEnd: '#00b87a' },
    { label: 'Total Volume',   value: `₱${(analytics.totalVolume/1000).toFixed(1)}K`, change: '+8.2%',  icon: '📊', accentStart: '#4d9fff', accentEnd: '#2563eb' },
    { label: 'Tokens Bought',  value: transactions.filter(t=>t.type==='BUY').reduce((s,t)=>s+t.tokens,0).toLocaleString(),  change: '+15.1%', icon: '📈', accentStart: '#a855f7', accentEnd: '#7c3aed' },
    { label: 'Tokens Sold',    value: transactions.filter(t=>t.type==='SELL').reduce((s,t)=>s+t.tokens,0).toLocaleString(), change: '-3.4%',  icon: '📉', accentStart: '#ff4d6a', accentEnd: '#dc2626' },
  ];

  return (
    <div className="content">
      <div className="grid-4 mb-6">{stats.map(s => <StatCard key={s.label} {...s} />)}</div>
      <div className="grid-2 mb-4">
        <TradingChart data={analytics.areaData} />
        <QuickTradePanel products={products} onTrade={onTrade} walletConnected={walletConnected} />
      </div>
      <RecentTransactions transactions={transactions} />
    </div>
  );
}
