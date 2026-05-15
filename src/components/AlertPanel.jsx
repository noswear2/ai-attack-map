import { useState, useEffect } from 'react';
import { Bell, BellOff, AlertTriangle, CheckCircle, X, Siren } from 'lucide-react';

export default function AlertPanel({ attacksPerMinute, attackTrend, benchmark, onSetBenchmark }) {
  const [alerts, setAlerts] = useState([]);
  const [inputVal, setInputVal] = useState(String(benchmark));
  const [editing, setEditing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const isBreached = attacksPerMinute >= benchmark;
  const isWarning = attacksPerMinute >= benchmark * 0.75 && !isBreached;

  useEffect(() => {
    if (isBreached && !isMuted) {
      const newAlert = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        apm: attacksPerMinute,
        threshold: benchmark,
        type: 'breach',
        dismissed: false,
      };
      setAlerts(prev => {
        const lastAlert = prev[0];
        if (lastAlert && Date.now() - lastAlert.id < 10000) return prev;
        return [newAlert, ...prev].slice(0, 20);
      });
    }
  }, [isBreached, attacksPerMinute, benchmark, isMuted]);

  const handleSetBenchmark = () => {
    const val = parseInt(inputVal, 10);
    if (!isNaN(val) && val > 0) {
      onSetBenchmark(val);
      setEditing(false);
    }
  };

  const dismiss = id => setAlerts(prev => prev.filter(a => a.id !== id));
  const clearAll = () => setAlerts([]);

  return (
    <div className={`panel alert-panel ${isBreached ? 'panel-breach' : ''}`}>
      <div className="panel-header">
        <Siren size={14} className={`panel-icon ${isBreached ? 'icon-breach' : ''}`} />
        <span>ALERT SYSTEM</span>
        <button
          className={`mute-btn ${isMuted ? 'muted' : ''}`}
          onClick={() => setIsMuted(m => !m)}
          title={isMuted ? 'Unmute alerts' : 'Mute alerts'}
        >
          {isMuted ? <BellOff size={12} /> : <Bell size={12} />}
        </button>
      </div>

      {/* Benchmark control */}
      <div className="benchmark-section">
        <div className="benchmark-label">ATTACK THRESHOLD (APM)</div>
        {editing ? (
          <div className="benchmark-edit">
            <input
              type="number"
              className="benchmark-input"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSetBenchmark()}
              autoFocus
              min={1}
            />
            <button className="btn-set" onClick={handleSetBenchmark}>SET</button>
            <button className="btn-cancel" onClick={() => setEditing(false)}>
              <X size={12} />
            </button>
          </div>
        ) : (
          <button className="benchmark-display" onClick={() => { setInputVal(String(benchmark)); setEditing(true); }}>
            <span className="benchmark-value">{benchmark}</span>
            <span className="benchmark-unit">attacks/min</span>
            <span className="benchmark-edit-hint">click to edit</span>
          </button>
        )}
      </div>

      {/* Status gauge */}
      <div className="apm-gauge">
        <div className="gauge-row">
          <span className="gauge-label">CURRENT RATE</span>
          <span className={`gauge-value ${isBreached ? 'val-breach' : isWarning ? 'val-warning' : 'val-ok'}`}>
            {attacksPerMinute} APM
          </span>
          <span className={`trend-indicator trend-${attackTrend}`}>
            {attackTrend === 'rising' ? '▲' : attackTrend === 'falling' ? '▼' : '●'}
          </span>
        </div>
        <div className="gauge-bar-bg">
          <div
            className={`gauge-bar-fill ${isBreached ? 'fill-breach' : isWarning ? 'fill-warning' : 'fill-ok'}`}
            style={{ width: `${Math.min(100, (attacksPerMinute / (benchmark * 1.5)) * 100)}%` }}
          />
          <div
            className="gauge-threshold-marker"
            style={{ left: `${Math.min(100, (benchmark / (benchmark * 1.5)) * 100)}%` }}
          />
        </div>
        <div className="gauge-labels-row">
          <span>0</span>
          <span className="threshold-label">⚠ {benchmark}</span>
          <span>{Math.round(benchmark * 1.5)}</span>
        </div>
      </div>

      {/* Status badge */}
      {isBreached ? (
        <div className="status-badge status-breach">
          <AlertTriangle size={14} />
          THRESHOLD BREACHED — PREPARE FOR ATTACK
        </div>
      ) : isWarning ? (
        <div className="status-badge status-warning">
          <AlertTriangle size={14} />
          APPROACHING THRESHOLD — HIGH ALERT
        </div>
      ) : (
        <div className="status-badge status-ok">
          <CheckCircle size={14} />
          WITHIN NORMAL PARAMETERS
        </div>
      )}

      {/* Alert log */}
      <div className="alert-log-header">
        <span>ALERT LOG ({alerts.length})</span>
        {alerts.length > 0 && (
          <button className="clear-btn" onClick={clearAll}>CLEAR ALL</button>
        )}
      </div>

      <div className="alert-log">
        {alerts.length === 0 ? (
          <div className="no-alerts">No alerts triggered</div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className={`alert-item alert-${alert.type}`}>
              <AlertTriangle size={11} className="alert-icon" />
              <div className="alert-content">
                <span className="alert-time">{alert.time}</span>
                <span className="alert-msg">
                  {alert.apm} APM exceeded threshold of {alert.threshold}
                </span>
              </div>
              <button className="dismiss-btn" onClick={() => dismiss(alert.id)}>
                <X size={10} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
