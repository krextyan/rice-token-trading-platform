/* ============================================================
   RICE TOKEN PLATFORM — UI Component Library
   Layer 5 of 7: Components
   Reusable, stateless (or lightly stateful) UI primitives.
   Each component has one visual responsibility.
   No business logic, no data imports belong here.
   ============================================================ */

import { useState } from 'react';

// ─────────────────────────────────────────────────────────────
// Spinner
// Visual loading indicator.
// ─────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color = 'var(--color-green)' }) {
  return (
    <div
      style={{
        width:       size,
        height:      size,
        border:      `2px solid var(--border-soft)`,
        borderTop:   `2px solid ${color}`,
        borderRadius: '50%',
        animation:   'spin 0.7s linear infinite',
        flexShrink:  0,
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// Badge
// Pill-shaped status/category indicator.
// variant: 'green' | 'red' | 'amber' | 'blue' | 'purple' | 'neutral'
// ─────────────────────────────────────────────────────────────
const BADGE_STYLES = {
  green:   { background: 'rgba(0,229,160,0.12)',   color: 'var(--color-green)',  border: '1px solid rgba(0,229,160,0.2)' },
  red:     { background: 'rgba(255,77,106,0.12)',  color: 'var(--color-red)',    border: '1px solid rgba(255,77,106,0.2)' },
  amber:   { background: 'rgba(255,181,71,0.12)',  color: 'var(--color-amber)',  border: '1px solid rgba(255,181,71,0.2)' },
  blue:    { background: 'rgba(77,159,255,0.12)',  color: 'var(--color-blue)',   border: '1px solid rgba(77,159,255,0.2)' },
  purple:  { background: 'rgba(168,85,247,0.12)', color: 'var(--color-purple)', border: '1px solid rgba(168,85,247,0.2)' },
  neutral: { background: 'var(--bg-overlay)',      color: 'var(--text-muted)',   border: '1px solid var(--border-subtle)' },
};

export function Badge({ variant = 'neutral', children, style }) {
  return (
    <span
      style={{
        display:      'inline-flex',
        alignItems:   'center',
        gap:          4,
        padding:      '3px 8px',
        borderRadius: 'var(--radius-full)',
        fontSize:     10,
        fontWeight:   700,
        letterSpacing: 0.3,
        whiteSpace:   'nowrap',
        ...BADGE_STYLES[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Button
// Multi-variant action button.
// variant: 'primary' | 'secondary' | 'danger' | 'ghost'
// size: 'sm' | 'md' | 'lg'
// ─────────────────────────────────────────────────────────────
const BTN_SIZES = {
  sm: { padding: '6px 12px', fontSize: 11 },
  md: { padding: '10px 20px', fontSize: 13 },
  lg: { padding: '12px 24px', fontSize: 14 },
};

const BTN_VARIANTS = {
  primary:   { background: 'var(--color-green)',               color: 'var(--bg-base)',    border: 'none' },
  secondary: { background: 'var(--bg-raised)',                 color: 'var(--text-primary)', border: '1px solid var(--border-soft)' },
  danger:    { background: 'rgba(255,77,106,0.1)',             color: 'var(--color-red)',  border: '1px solid rgba(255,77,106,0.2)' },
  ghost:     { background: 'transparent',                      color: 'var(--text-secondary)', border: '1px solid transparent' },
  buy:       { background: 'rgba(0,229,160,0.1)',              color: 'var(--color-green)', border: '1px solid rgba(0,229,160,0.3)' },
  sell:      { background: 'rgba(255,77,106,0.1)',             color: 'var(--color-red)',  border: '1px solid rgba(255,77,106,0.3)' },
  chain:     { background: 'rgba(77,159,255,0.08)',            color: 'var(--color-blue)', border: '1px solid rgba(77,159,255,0.2)' },
};

export function Button({
  children,
  variant  = 'secondary',
  size     = 'md',
  disabled = false,
  loading  = false,
  onClick,
  style,
  fullWidth,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        display:       'inline-flex',
        alignItems:    'center',
        justifyContent:'center',
        gap:           8,
        borderRadius:  'var(--radius-md)',
        fontFamily:    'var(--font-sans)',
        fontWeight:    700,
        cursor:        (disabled || loading) ? 'not-allowed' : 'pointer',
        opacity:       (disabled || loading) ? 0.5 : 1,
        transition:    'all var(--transition-base)',
        whiteSpace:    'nowrap',
        width:         fullWidth ? '100%' : 'auto',
        ...BTN_SIZES[size],
        ...BTN_VARIANTS[variant],
        ...style,
      }}
    >
      {loading ? <Spinner size={14} /> : children}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Input / Select
// Styled form field components.
// ─────────────────────────────────────────────────────────────
const FIELD_BASE = {
  background:   'var(--bg-raised)',
  border:       '1px solid var(--border-soft)',
  borderRadius: 'var(--radius-md)',
  padding:      '10px 14px',
  color:        'var(--text-primary)',
  fontFamily:   'var(--font-sans)',
  fontSize:     13,
  width:        '100%',
  outline:      'none',
  transition:   'border-color var(--transition-base)',
};

export function Input({ placeholder, value, onChange, type = 'text', style }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...FIELD_BASE,
        borderColor: focused ? 'var(--color-green)' : 'var(--border-soft)',
        ...style,
      }}
    />
  );
}

export function Select({ value, onChange, children, style }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...FIELD_BASE,
        borderColor: focused ? 'var(--color-green)' : 'var(--border-soft)',
        cursor: 'pointer',
        ...style,
      }}
    >
      {children}
    </select>
  );
}

// ─────────────────────────────────────────────────────────────
// Modal
// Accessible overlay dialog with backdrop dismiss.
// ─────────────────────────────────────────────────────────────
export function Modal({ title, subtitle, children, onClose, footer }) {
  return (
    <div
      style={{
        position:       'fixed',
        inset:          0,
        background:     'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(4px)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        zIndex:         1000,
        animation:      'fadeIn 0.2s',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background:    'var(--bg-surface)',
          border:        '1px solid var(--border-soft)',
          borderRadius:  'var(--radius-xl)',
          padding:       28,
          width:         480,
          maxWidth:      '95vw',
          maxHeight:     '85vh',
          overflowY:     'auto',
          animation:     'slideUp 0.2s',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 2 }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 24 }}>{subtitle}</div>
        )}
        {children}
        {footer && (
          <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'flex-end' }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Toast / ToastContainer
// Ephemeral notification stack (top-right).
// ─────────────────────────────────────────────────────────────
const TOAST_ICONS  = { success: '✅', error: '❌', info: 'ℹ️' };
const TOAST_BORDER = {
  success: 'var(--color-green)',
  error:   'var(--color-red)',
  info:    'var(--color-blue)',
};

export function Toast({ message, type = 'info' }) {
  return (
    <div
      style={{
        background:   'var(--bg-surface)',
        border:       '1px solid var(--border-soft)',
        borderLeft:   `3px solid ${TOAST_BORDER[type]}`,
        borderRadius: 'var(--radius-md)',
        padding:      '12px 16px',
        fontSize:     13,
        fontWeight:   600,
        display:      'flex',
        alignItems:   'center',
        gap:          10,
        animation:    'slideInRight 0.3s ease',
        boxShadow:    '0 8px 24px rgba(0,0,0,0.3)',
        minWidth:     260,
      }}
    >
      <span>{TOAST_ICONS[type]}</span>
      {message}
    </div>
  );
}

export function ToastContainer({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div
      style={{
        position:      'fixed',
        top:           20,
        right:         20,
        zIndex:        9999,
        display:       'flex',
        flexDirection: 'column',
        gap:           8,
      }}
    >
      {toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} />)}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Pagination
// Page number controls with prev/next.
// ─────────────────────────────────────────────────────────────
export function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const btnStyle = (active) => ({
    width:        32,
    height:       32,
    borderRadius: 'var(--radius-sm)',
    border:       `1px solid ${active ? 'var(--color-green)' : 'var(--border-subtle)'}`,
    background:   active ? 'rgba(0,229,160,0.08)' : 'var(--bg-raised)',
    color:        active ? 'var(--color-green)' : 'var(--text-secondary)',
    cursor:       'pointer',
    fontSize:     12,
    fontWeight:   600,
    display:      'flex',
    alignItems:   'center',
    justifyContent: 'center',
    transition:   'all var(--transition-base)',
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 20 }}>
      <button style={btnStyle(false)} onClick={() => onChange(Math.max(1, current - 1))}>‹</button>
      {Array.from({ length: total }, (_, i) => i + 1).map(p => (
        <button key={p} style={btnStyle(p === current)} onClick={() => onChange(p)}>{p}</button>
      ))}
      <button style={btnStyle(false)} onClick={() => onChange(Math.min(total, current + 1))}>›</button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// EmptyState
// Placeholder when a list has no items.
// ─────────────────────────────────────────────────────────────
export function EmptyState({ icon = '📋', message = 'No data found' }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <div className="empty-state__text">{message}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CertificateCard
// Displays a blockchain certificate with verified styling.
// ─────────────────────────────────────────────────────────────
export function CertificateCard({ product }) {
  const fields = [
    ['Origin',    product.origin],
    ['Price',     `₱${product.price}/token`],
    ['Category',  product.category],
    ['Certified', product.certDate],
    ['Network',   'Base Sepolia Testnet'],
  ];

  return (
    <div
      style={{
        background:   'linear-gradient(135deg, var(--bg-raised), var(--bg-overlay))',
        border:       '1px solid rgba(0,229,160,0.2)',
        borderRadius: 14,
        padding:      24,
        position:     'relative',
        overflow:     'hidden',
        boxShadow:    'var(--glow-green-lg)',
      }}
    >
      {/* Decorative glow bubble */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, background: 'radial-gradient(circle, rgba(0,229,160,0.1), transparent)', borderRadius: '50%' }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <span style={{ fontSize: 32 }}>🌾</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>{product.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Digital Rice Certificate</div>
        </div>
        <Badge variant="green">⛓ Verified</Badge>
      </div>

      {/* Fields */}
      {fields.map(([key, val]) => (
        <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{key}</span>
          <span style={{ fontSize: 12, fontWeight: 600 }}>{val}</span>
        </div>
      ))}

      {/* TX Hash */}
      <div style={{ marginTop: 12 }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>TRANSACTION HASH</div>
        <div style={{
          fontFamily:   'var(--font-mono)',
          fontSize:     9,
          color:        'var(--text-muted)',
          wordBreak:    'break-all',
          padding:      '8px 12px',
          background:   'var(--bg-base)',
          borderRadius: 'var(--radius-sm)',
          border:       '1px solid var(--border-subtle)',
          marginTop:    8,
        }}>
          {product.txHash}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ChartTooltip
// Consistent custom tooltip style for recharts.
// ─────────────────────────────────────────────────────────────
export const CHART_TOOLTIP_STYLE = {
  contentStyle: {
    background:   'var(--bg-raised)',
    border:       '1px solid var(--border-soft)',
    borderRadius: 8,
    fontSize:     12,
    fontFamily:   'var(--font-sans)',
  },
};

export const CHART_AXIS_STYLE = {
  tick:     { fill: 'var(--text-muted)', fontSize: 11 },
  axisLine: false,
  tickLine: false,
};
