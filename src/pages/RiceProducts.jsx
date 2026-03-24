/* ============================================================
   RICE TOKEN PLATFORM — Rice Products Page
   Layer 6 of 7: Pages
   ============================================================ */

import { useState } from 'react';
import { Button, Badge, Input, Select, Modal, CertificateCard, EmptyState, Spinner } from '../components/ui/index.jsx';
import { PRODUCT_CATEGORIES } from '../data/constants.js';

// ── ProductCard ───────────────────────────────────────────────
function ProductCard({ product, onEdit, onDelete, onVerify, onViewCert, isVerifying }) {
  return (
    <div
      style={{
        background:   'var(--bg-surface)',
        border:       '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding:      20,
        transition:   'all var(--transition-base)',
        display:      'flex',
        flexDirection:'column',
        gap:          0,
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-soft)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>{product.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>📍 {product.origin}</div>
        </div>
        <Badge variant={product.verified ? 'green' : 'amber'}>
          {product.verified ? '⛓ Verified' : '⚠ Unverified'}
        </Badge>
      </div>

      {/* Price */}
      <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-green)', marginBottom: 6 }}>
        ₱{product.price}<span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>/token</span>
      </div>

      {/* Description */}
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.5 }}>
        {product.description}
      </div>

      {/* Meta badges */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <Badge variant="blue">{product.category}</Badge>
        <Badge variant="neutral">📦 {product.stock} units</Badge>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <Button variant="secondary" size="sm" onClick={() => onEdit(product)}>✏ Edit</Button>

        {product.verified ? (
          <Button variant="ghost" size="sm"
            style={{ background: 'rgba(0,229,160,0.08)', color: 'var(--color-green)', border: '1px solid rgba(0,229,160,0.2)' }}
            onClick={() => onViewCert(product)}
          >
            🔍 View Cert
          </Button>
        ) : (
          <Button variant="chain" size="sm" loading={isVerifying} onClick={() => onVerify(product.id)}>
            {isVerifying ? null : '⛓ Verify'}
          </Button>
        )}

        <Button variant="danger" size="sm" onClick={() => onDelete(product.id)}>🗑</Button>
      </div>
    </div>
  );
}

// ── ProductFormModal ──────────────────────────────────────────
function ProductFormModal({ editing, form, onFieldChange, onSave, onClose }) {
  const isEdit = !!editing;
  return (
    <Modal
      title={isEdit ? 'Edit Product' : 'Add Rice Product'}
      subtitle="Fill in product details below"
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="primary"   onClick={onSave}>
            {isEdit ? 'Save Changes' : 'Add Product'}
          </Button>
        </>
      }
    >
      <div className="form-row">
        <div className="form-group">
          <label className="label">Product Name *</label>
          <Input value={form.name}   onChange={v => onFieldChange('name', v)}   placeholder="e.g. Milagrosa Premium" />
        </div>
        <div className="form-group">
          <label className="label">Origin *</label>
          <Input value={form.origin} onChange={v => onFieldChange('origin', v)} placeholder="e.g. Nueva Ecija, PH" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="label">Price (₱/token) *</label>
          <Input type="number" value={form.price} onChange={v => onFieldChange('price', v)} placeholder="0" />
        </div>
        <div className="form-group">
          <label className="label">Stock (units)</label>
          <Input type="number" value={form.stock} onChange={v => onFieldChange('stock', v)} placeholder="0" />
        </div>
      </div>
      <div className="form-group">
        <label className="label">Category</label>
        <Select value={form.category} onChange={v => onFieldChange('category', v)}>
          {PRODUCT_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </Select>
      </div>
      <div className="form-group">
        <label className="label">Description</label>
        <Input value={form.description} onChange={v => onFieldChange('description', v)} placeholder="Short product description" />
      </div>
    </Modal>
  );
}

// ── RiceProducts (Page Export) ────────────────────────────────
export default function RiceProducts({ products, formState, onAdd, onUpdate, onDelete, onVerify, verifying }) {
  const [search,   setSearch]   = useState('');
  const [filter,   setFilter]   = useState('All');
  const [certView, setCertView] = useState(null);

  const { isOpen, editing, form, openAdd, openEdit, close, updateField, isValid } = formState;

  const filtered = products.filter(p =>
    (filter === 'All' || p.category === filter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    if (!isValid) return;
    editing ? onUpdate(editing.id, form) : onAdd(form);
    close();
  };

  return (
    <div className="content">
      {/* Filter Row */}
      <div className="filter-row">
        <Input placeholder="🔍 Search products..." value={search} onChange={setSearch} style={{ width: 'auto', flex: 1 }} />
        {['All', ...PRODUCT_CATEGORIES].map(f => (
          <Button key={f} variant={filter === f ? 'primary' : 'secondary'} size="sm" onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
        <Button variant="primary" style={{ marginLeft: 'auto' }} onClick={openAdd}>
          + Add Product
        </Button>
      </div>

      {/* Product Grid */}
      <div className="grid-3">
        {filtered.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            onEdit={openEdit}
            onDelete={onDelete}
            onVerify={(id) => onVerify(id)}
            onViewCert={setCertView}
            isVerifying={verifying === p.id}
          />
        ))}
      </div>
      {filtered.length === 0 && <EmptyState icon="🌾" message="No products found" />}

      {/* Add / Edit Modal */}
      {isOpen && (
        <ProductFormModal
          editing={editing}
          form={form}
          onFieldChange={updateField}
          onSave={handleSave}
          onClose={close}
        />
      )}

      {/* Certificate View Modal */}
      {certView && (
        <Modal
          title="Digital Certificate"
          subtitle="Blockchain-verified rice product record"
          onClose={() => setCertView(null)}
          footer={<Button variant="primary" onClick={() => setCertView(null)}>Close</Button>}
        >
          <CertificateCard product={certView} />
        </Modal>
      )}
    </div>
  );
}
