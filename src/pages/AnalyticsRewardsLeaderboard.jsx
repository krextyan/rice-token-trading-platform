/* ============================================================
   RICE TOKEN PLATFORM — Analytics Page
   Layer 6 of 7: Pages
   ============================================================ */

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { CHART_TOOLTIP_STYLE, CHART_AXIS_STYLE } from '../components/ui/index.jsx';
import { LEADERBOARD_DATA } from '../data/constants.js';

// ── MetricCard ────────────────────────────────────────────────
function MetricCard({ label, value, icon, color }) {
  return (
    <div className="card" style={{ borderTop: `3px solid ${color}`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color, marginTop: 6 }}>{value}</div>
      <div style={{ fontSize: 32, position: 'absolute', right: 20, bottom: 20, opacity: 0.15, filter: 'grayscale(0.5)' }}>{icon}</div>
    </div>
  );
}

// ── Analytics (Page Export) ───────────────────────────────────
export function Analytics({ analytics = {} }) {
  const { 
    totalVolume = 0, 
    byProduct = [], 
    topProduct = {}, 
    highestValue = {}, 
    pieData = [], 
    barData = [] 
  } = analytics || {};

  const totalVolumeAll = (byProduct || []).reduce((s, p) => s + p.volume, 0);
  const topProductName = topProduct?.name || '—';
  const highestPrice = highestValue?.price || 0;

  return (
    <div className="content">
      {/* Metrics row */}
      <div className="grid-4 mb-6">
        <MetricCard label="Total Revenue"   value={`₱${(totalVolume / 1000).toFixed(1)}K`} icon="💰" color="var(--color-green)" />
        <MetricCard label="Products Tracked" value={byProduct.length}                        icon="📊" color="var(--color-blue)" />
        <MetricCard label="Top Product"      value={topProductName}                          icon="🏆" color="var(--color-amber)" />
        <MetricCard label="Highest Price"    value={`₱${highestPrice}`}                      icon="💎" color="var(--color-purple)" />
      </div>

      <div className="grid-2 mb-4">
        {/* Bar Chart */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Buy vs Sell Volume</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>Daily token trading activity</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" {...CHART_AXIS_STYLE} />
              <YAxis {...CHART_AXIS_STYLE} />
              <Tooltip {...CHART_TOOLTIP_STYLE} />
              <Bar dataKey="buy"  fill="#00e5a0" radius={[4,4,0,0]} name="Buy" />
              <Bar dataKey="sell" fill="#ff4d6a" radius={[4,4,0,0]} name="Sell" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Buy / Sell Ratio</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>Total value distribution</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value">
                <Cell fill="#00e5a0" />
                <Cell fill="#ff4d6a" />
              </Pie>
              <Tooltip {...CHART_TOOLTIP_STYLE} itemStyle={{ color: '#fff' }} formatter={(v) => `₱${v.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
            {pieData.map((d, i) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: i === 0 ? '#00e5a0' : '#ff4d6a' }} />
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{d.name} ₱{d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Performance Table */}
      <div className="card">
        <div className="section-title">Product Performance</div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Trades</th><th>Volume</th><th>Market Share</th></tr></thead>
            <tbody>
              {byProduct.map((p, i) => {
                const share = totalVolumeAll ? (p.volume / totalVolumeAll * 100).toFixed(1) : 0;
                return (
                  <tr key={p.name}>
                    <td style={{ fontWeight: 600 }}>{i === 0 ? '🏆 ' : ''}{p.name}</td>
                    <td>{p.count}</td>
                    <td style={{ color: 'var(--color-green)', fontWeight: 700 }}>₱{p.volume.toLocaleString()}</td>
                    <td style={{ width: 200 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="progress" style={{ flex: 1 }}>
                          <div className="progress__fill" style={{ width: `${share}%`, background: 'var(--color-green)' }} />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 36 }}>{share}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   RICE TOKEN PLATFORM — Rewards Page
   ============================================================ */

// ── Rewards (Page Export) ─────────────────────────────────────
export function Rewards({ rewardData = {}, achievements = [] }) {
  const { 
    points = 0, 
    currentLevel = '🐣 Seedling', 
    nextMax = 100, 
    progress = 0, 
    stats = { totalTokensTraded: 0, totalTransactions: 0, buyCount: 0, sellCount: 0 } 
  } = rewardData || {};

  const levelName = currentLevel.split(' ')[0] || '🐣';
  const displayPoints = points.toLocaleString();

  return (
    <div className="content">
      <div className="grid-2 mb-5">
        {/* Level Card */}
        <div className="card card--glow card--elevated">
          <div style={{ fontSize: 48, marginBottom: 12 }}>{levelName}</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{currentLevel}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>Your current trading rank</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-amber)', marginBottom: 4 }}>
            {displayPoints}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14 }}>REWARD POINTS</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Progress to next level</div>
          <div className="progress" style={{ height: 8, marginBottom: 6 }}>
            <div className="progress__fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, var(--color-green), var(--color-blue))' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)' }}>
            <span>{points} pts</span><span>{nextMax} pts</span>
          </div>
        </div>

        {/* Stats Card */}
        <div className="card">
          <div className="section-title">Your Stats</div>
          {[
            ['Total Tokens Traded', stats.totalTokensTraded.toLocaleString(), '🌾'],
            ['Total Transactions',  stats.totalTransactions,                  '📊'],
            ['Buy Transactions',    stats.buyCount,                           '📈'],
            ['Sell Transactions',   stats.sellCount,                          '📉'],
          ].map(([label, value, icon]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{icon} {label}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-green)' }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>🏅 Achievements</div>
      <div className="grid-2">
        {achievements.map(a => (
          <div
            key={a.id}
            style={{
              display:      'flex',
              gap:          14,
              padding:      16,
              borderRadius: 'var(--radius-lg)',
              border:       '1px solid var(--border-subtle)',
              background:   'var(--bg-raised)',
              opacity:      a.unlocked ? 1 : 0.5,
              transition:   'all var(--transition-base)',
            }}
          >
            <div style={{ fontSize: 28, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-surface)', borderRadius: 10 }}>
              {a.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{a.title}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{a.desc}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-amber)', marginTop: 4 }}>+{a.points} pts</div>
            </div>
            {a.unlocked
              ? <span style={{ alignSelf: 'center', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, background: 'rgba(0,229,160,0.12)', color: 'var(--color-green)', border: '1px solid rgba(0,229,160,0.2)' }}>Earned ✓</span>
              : <span style={{ alignSelf: 'center', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, background: 'var(--bg-overlay)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}>Locked 🔒</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   RICE TOKEN PLATFORM — Leaderboard Page
   ============================================================ */

// ── Leaderboard (Page Export) ─────────────────────────────────
export function Leaderboard({ transactions = [] }) {
  const safeTransactions = transactions || [];
  const myTokens = safeTransactions.reduce((s, t) => s + t.tokens, 0);
  const myPoints = Math.floor(myTokens / 10);

  const allUsers = [
    ...LEADERBOARD_DATA,
    { name: 'You', tokens: myTokens, points: myPoints, trades: safeTransactions.length, badge: '⭐ You', isMe: true, rank: 0 },
  ]
    .sort((a, b) => b.tokens - a.tokens)
    .map((u, i) => ({ ...u, rank: i + 1 }));

  const podiumColors = [
    'rgba(255,181,71,0.3)', 'rgba(200,200,200,0.2)', 'rgba(180,100,50,0.2)'
  ];
  const rankIcon = (r) => r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : `#${r}`;

  return (
    <div className="content">
      {/* Podium */}
      <div className="grid-3 mb-5">
        {allUsers.slice(0, 3).map((u, i) => (
          <div key={u.name} className="card" style={{ textAlign: 'center', padding: '28px 20px', borderColor: podiumColors[i] }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{rankIcon(i + 1)}</div>
            <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{u.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>{u.badge}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-green)' }}>{u.tokens.toLocaleString()}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>tokens held</div>
            <div style={{ fontSize: 12, color: 'var(--color-amber)', fontWeight: 700, marginTop: 6 }}>{u.points.toLocaleString()} pts</div>
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="card">
        <div className="section-title">Full Rankings</div>
        {allUsers.map(u => (
          <div
            key={u.name}
            style={{
              display:      'flex',
              alignItems:   'center',
              gap:          14,
              padding:      '14px 16px',
              borderRadius: 'var(--radius-md)',
              border:       u.isMe ? '1px solid rgba(0,229,160,0.4)' : `1px solid ${u.rank <= 3 ? 'rgba(255,255,255,0.08)' : 'var(--border-subtle)'}`,
              background:   u.isMe ? 'rgba(0,229,160,0.06)' : (u.rank <= 3 ? 'var(--bg-raised)' : 'transparent'),
              marginBottom: 6,
              transition:   'all var(--transition-base)',
              cursor:       'default',
            }}
            onMouseEnter={(e) => { if(!u.isMe) e.currentTarget.style.background = 'var(--bg-raised)'; }}
            onMouseLeave={(e) => { if(!u.isMe) e.currentTarget.style.background = u.rank <= 3 ? 'var(--bg-raised)' : 'transparent'; }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, width: 36, textAlign: 'center' }}>
              {rankIcon(u.rank)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                {u.name}
                {u.isMe && <span style={{ fontSize: 8, fontWeight: 700, padding: '2px 6px', borderRadius: 10, background: 'rgba(0,229,160,0.12)', color: 'var(--color-green)', border: '1px solid rgba(0,229,160,0.2)' }}>YOU</span>}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{u.badge} · {u.trades} trades</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-green)' }}>{u.tokens.toLocaleString()} 🌾</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{u.points.toLocaleString()} pts</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
