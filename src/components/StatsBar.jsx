import { Activity, Shield, Zap, AlertTriangle, Pause, Play } from 'lucide-react';

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="stat-card" style={{ '--accent': accent }}>
      <Icon size={16} className="stat-icon" style={{ color: accent }} />
      <div className="stat-body">
        <div className="stat-value" style={{ color: accent }}>{value}</div>
        <div className="stat-label">{label}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
    </div>
  );
}

export default function StatsBar({ totalAttacks, activeArcs, attacksPerMinute, alertCount, attackTrend, isPaused, onTogglePause }) {
  const trendSymbol = attackTrend === 'rising' ? '▲' : attackTrend === 'falling' ? '▼' : '●';
  const trendColor = attackTrend === 'rising' ? '#ff3b4e' : attackTrend === 'falling' ? '#00ff9d' : '#00d4ff';

  return (
    <header className="stats-bar">
      <div className="brand">
        <div className="brand-icon">
          <span className="brand-pulse" />
          AI
        </div>
        <div className="brand-text">
          <div className="brand-title">THREAT MAP</div>
          <div className="brand-sub">LIVE AI ATTACK INTELLIGENCE</div>
        </div>
      </div>

      <div className="stats-row">
        <StatCard
          icon={Zap}
          label="TOTAL ATTACKS"
          value={totalAttacks.toLocaleString()}
          accent="#00d4ff"
        />
        <StatCard
          icon={Activity}
          label="ATTACKS / MIN"
          value={attacksPerMinute}
          sub={<span style={{ color: trendColor }}>{trendSymbol} {attackTrend}</span>}
          accent="#00ff9d"
        />
        <StatCard
          icon={Shield}
          label="ACTIVE ARCS"
          value={activeArcs}
          accent="#9d6fff"
        />
        <StatCard
          icon={AlertTriangle}
          label="ALERTS"
          value={alertCount}
          accent={alertCount > 0 ? '#ff3b4e' : '#4a7fa5'}
        />
      </div>

      <div className="header-controls">
        <div className="live-indicator">
          <span className={`live-dot ${isPaused ? 'paused' : ''}`} />
          {isPaused ? 'PAUSED' : 'LIVE'}
        </div>
        <button className="pause-btn" onClick={onTogglePause} title={isPaused ? 'Resume' : 'Pause'}>
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
          {isPaused ? 'RESUME' : 'PAUSE'}
        </button>
      </div>
    </header>
  );
}
