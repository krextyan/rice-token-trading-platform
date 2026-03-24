/* ============================================================
   RICE TOKEN PLATFORM — Transaction History Page
   Layer 6 of 7: Pages
   ============================================================ */

import { useState } from 'react';
import { Badge, Button, Input, Select, Modal, Pagination, EmptyState } from '../components/ui/index.jsx';
import { useTransactionFilters } from '../hooks/index.js';
import { TRANSACTIONS_PER_PAGE } from '../data/constants.js';

// ── TransactionRow ────────────────────────────────────────────
function TransactionRow({ tx, onViewDetail }) {
  return (
    <tr style={{ cursor: 'pointer' }} onClick={() => onViewDetail(tx)}>
      <td>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
          {tx.id}
        </span>
      </td>
      <td><Badge variant={tx.type === 'BUY' ? 'green' : 'red'}>{tx.type}</Badge></td>
      <td style={{ fontWeight: 600 }}>{tx.product}</td>
      <td style={{ fontFamily: 'var(--font-mono)' }}>{tx.tokens}</td>
      <td style={{ color: 'var(--text-secondary)' }}>₱{tx.price}</td>
      <td style={{ fontWeight: 700, color: tx.type === 'BUY' ? 'var(--color-green)' : 'var(--color-red)' }}>₱{tx.total.toLocaleString()}</td>
      <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tx.date} {tx.time}</td>
      <td><Badge variant={tx.status === 'Confirmed' ? 'green' : 'amber'}>{tx.status}</Badge></td>
      <td>
        <Button variant="secondary" size="sm" onClick={e => { e.stopPropagation(); onViewDetail(tx); }}>
          View →
        </Button>
      </td>
    </tr>
  );
}

// ── TransactionDetailModal ────────────────────────────────────
function TransactionDetailModal({ tx, onClose }) {
  const fields = [
    ['Transaction ID', tx.id],
    ['Type',           tx.type],
    ['Product',        tx.product],
    ['Tokens',         tx.tokens],
    ['Unit Price',     `₱${tx.price}`],
    ['Total Value',    `₱${tx.total.toLocaleString()}`],
    ['Date & Time',    `${tx.date} ${tx.time}`],
    ['Status',         tx.status],
    ['Trader',         tx.user],
  ];

  const valueColor = (key, val) => {
    if (key === 'Total Value') return tx.type === 'BUY' ? 'var(--color-green)' : 'var(--color-red)';
    if (key === 'Type') return tx.type === 'BUY' ? 'var(--color-green)' : 'var(--color-red)';
    return 'var(--text-primary)';
  };

  return (
    <Modal
      title="Transaction Detail"
      subtitle={`Reference: ${tx.id}`}
      onClose={onClose}
      footer={<Button variant="primary" onClick={onClose}>Close</Button>}
    >
      {fields.map(([key, val]) => (
        <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{key}</span>
          <span style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-mono)', color: valueColor(key, val) }}>
            {val}
          </span>
        </div>
      ))}
    </Modal>
  );
}

// ── TransactionHistory (Page Export) ─────────────────────────
export default function TransactionHistory({ transactions }) {
  const [detailTx, setDetailTx] = useState(null);

  const {
    search, filter, sort,
    paginated, page, totalPages, totalResults,
    setSearch, setFilter, setSort, setPage,
  } = useTransactionFilters(transactions, TRANSACTIONS_PER_PAGE);

  return (
    <div className="content">
      {/* Filters */}
      <div className="filter-row">
        <Input
          placeholder="🔍 Search by product or ID..."
          value={search}
          onChange={setSearch}
          style={{ flex: 1 }}
        />
        <Select value={filter} onChange={setFilter} style={{ width: 140 }}>
          <option value="All">All Types</option>
          <option value="BUY">Buy Only</option>
          <option value="SELL">Sell Only</option>
        </Select>
        <Select value={sort} onChange={setSort} style={{ width: 170 }}>
          <option value="date-desc">Latest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </Select>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          {totalResults} result{totalResults !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>TXN ID</th>
                <th>Type</th>
                <th>Product</th>
                <th>Tokens</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(tx => (
                <TransactionRow key={tx.id} tx={tx} onViewDetail={setDetailTx} />
              ))}
            </tbody>
          </table>
        </div>

        {paginated.length === 0 && (
          <EmptyState icon="🔍" message="No transactions match your filters" />
        )}

        <Pagination current={page} total={totalPages} onChange={setPage} />
      </div>

      {/* Detail Modal */}
      {detailTx && (
        <TransactionDetailModal tx={detailTx} onClose={() => setDetailTx(null)} />
      )}
    </div>
  );
}
