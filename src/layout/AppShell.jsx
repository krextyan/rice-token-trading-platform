/* ============================================================
   RICE TOKEN PLATFORM — Application Layout
   Layer 7 of 7: Layout
   The persistent application shell: Sidebar, Topbar, and the
   main content wrapper. Receives page state and wallet state
   as props — it has no knowledge of what each page renders.
   ============================================================ */

import { Button, Spinner } from '../components/ui/index.jsx';
import { NAV_ITEMS } from '../data/constants.js';

// ── SidebarLogo ───────────────────────────────────────────────
function SidebarLogo() {
  return (
    <div
      style={{
        padding:       '0 20px 24px',
        borderBottom:  '1px solid var(--border-subtle)',
        display:       'flex',
        alignItems:    'center',
        gap:           10,
      }}
    >
      <div
        style={{
          width:        36,
          height:       36,
          background:   'linear-gradient(135deg, var(--color-green), var(--color-blue))',
          borderRadius: 10,
          display:      'flex',
          alignItems:   'center',
          justifyContent: 'center',
          fontSize:     18,
          boxShadow:    'var(--glow-blue-sm)',
          flexShrink:   0,
        }}
      >
        🌾
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 13, lineHeight: 1.2 }}>Rice Token</div>
        <div style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1 }}>
          TRADING PLATFORM
        </div>
      </div>
    </div>
  );
}

// ── NavItem ───────────────────────────────────────────────────
function NavItem({ item, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display:       'flex',
        alignItems:    'center',
        gap:           10,
        padding:       '10px 12px',
        borderRadius:  'var(--radius-md)',
        cursor:        'pointer',
        fontSize:      13,
        fontWeight:    500,
        color:         isActive ? 'var(--color-green)' : 'var(--text-secondary)',
        background:    isActive ? 'rgba(0,229,160,0.08)' : 'transparent',
        border:        `1px solid ${isActive ? 'rgba(0,229,160,0.15)' : 'transparent'}`,
        transition:    'all var(--transition-base)',
        marginBottom:  2,
        userSelect:    'none',
      }}
      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-raised)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
      onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; } }}
    >
      <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
      <span style={{ flex: 1 }}>{item.label}</span>
      {item.badge && (
        <span style={{ marginLeft: 'auto', background: 'var(--color-green)', color: 'var(--bg-base)', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 10 }}>
          {item.badge}
        </span>
      )}
    </div>
  );
}

// ── WalletButton ──────────────────────────────────────────────
function WalletButton({ isConnected, connecting, displayAddress, fullAddress, onConnect }) {
  return (
    <div style={{ padding: 12, borderTop: '1px solid var(--border-subtle)' }}>
      <button
        onClick={onConnect}
        disabled={connecting || isConnected}
        style={{
          width:         '100%',
          padding:       '10px 12px',
          borderRadius:  'var(--radius-md)',
          border:        `1px solid ${isConnected ? 'rgba(0,229,160,0.3)' : 'var(--border-soft)'}`,
          background:    isConnected ? 'rgba(0,229,160,0.05)' : 'var(--bg-raised)',
          cursor:        (connecting || isConnected) ? 'default' : 'pointer',
          fontFamily:    'var(--font-sans)',
          fontSize:      11,
          fontWeight:    600,
          color:         isConnected ? 'var(--color-green)' : 'var(--text-primary)',
          transition:    'all var(--transition-base)',
          display:       'flex',
          alignItems:    'center',
          gap:           8,
        }}
      >
        {connecting ? (
          <><Spinner size={14} /><span>Connecting…</span></>
        ) : isConnected ? (
          <>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-green)', boxShadow: '0 0 6px var(--color-green)', animation: 'pulse 2s infinite', flexShrink: 0 }} />
            <span>Connected</span>
          </>
        ) : (
          <><span>🔗</span><span>Connect Wallet</span></>
        )}
      </button>

      {isConnected && fullAddress && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', marginTop: 4, padding: '0 4px', wordBreak: 'break-all' }}>
          {fullAddress.slice(0, 10)}...{fullAddress.slice(-6)}
        </div>
      )}
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────
export function Sidebar({ currentPage, onNavigate, wallet }) {
  // Group nav items by section
  const sections = [...new Set(NAV_ITEMS.map(item => item.section))];

  return (
    <aside
      style={{
        width:          220,
        minWidth:       220,
        background:     'var(--bg-surface)',
        borderRight:    '1px solid var(--border-subtle)',
        display:        'flex',
        flexDirection:  'column',
        padding:        '20px 0',
        overflowY:      'auto',
        zIndex:         100,
      }}
    >
      <SidebarLogo />

      {/* Navigation */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        {sections.map(section => (
          <div key={section}>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: 1.5, fontWeight: 600, padding: '0 8px', margin: '16px 0 6px', textTransform: 'uppercase' }}>
              {section}
            </div>
            {NAV_ITEMS
              .filter(item => item.section === section)
              .map(item => (
                <NavItem
                  key={item.id}
                  item={item}
                  isActive={currentPage === item.id}
                  onClick={() => onNavigate(item.id)}
                />
              ))
            }
          </div>
        ))}
      </nav>

      {/* Wallet */}
      <WalletButton
        isConnected={wallet.isConnected}
        connecting={wallet.connecting}
        displayAddress={wallet.displayAddress}
        fullAddress={wallet.address}
        onConnect={wallet.connect}
      />
    </aside>
  );
}

// ── Topbar ────────────────────────────────────────────────────
export function Topbar({ pageLabel, tokenBalance }) {
  return (
    <header
      style={{
        padding:        '16px 28px',
        borderBottom:   '1px solid var(--border-subtle)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        background:     'var(--bg-surface)',
        position:       'sticky',
        top:            0,
        zIndex:         50,
      }}
    >
      <div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{pageLabel}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
          Rice Token Trading Platform · Base Sepolia
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Network badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(77,159,255,0.1)', border: '1px solid rgba(77,159,255,0.2)', fontSize: 11, color: 'var(--color-blue)', fontWeight: 600 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-blue)', animation: 'pulse 2s infinite' }} />
          Base Sepolia
        </div>

        {/* Token balance chip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.15)', fontSize: 12, fontWeight: 700, color: 'var(--color-green)' }}>
          🌾 {tokenBalance.toLocaleString()} RTC
        </div>
      </div>
    </header>
  );
}

// ── AppShell ──────────────────────────────────────────────────
// The root layout that wraps Sidebar + main content area.
// Children = the currently active page.
export function AppShell({ currentPage, onNavigate, wallet, tokenBalance, children }) {
  const currentItem = NAV_ITEMS.find(item => item.id === currentPage);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        wallet={wallet}
      />
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <Topbar
          pageLabel={currentItem?.label || 'Dashboard'}
          tokenBalance={tokenBalance}
        />
        <div style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
