import { Shield, Activity, ChevronRight } from 'lucide-react';
import { APT_GROUPS } from '../data/aptData';

const SEVERITY_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 };

export default function APTPanel({ aptStats, selectedAPTs, onToggleAPT }) {
  const sorted = [...APT_GROUPS].sort(
    (a, b) => (aptStats[b.id] || 0) - (aptStats[a.id] || 0)
  );

  return (
    <div className="panel apt-panel">
      <div className="panel-header">
        <Shield size={14} className="panel-icon" />
        <span>APT INTELLIGENCE</span>
        <span className="panel-count">{APT_GROUPS.length} GROUPS</span>
      </div>

      <div className="apt-list">
        {sorted.map(apt => {
          const count = aptStats[apt.id] || 0;
          const isSelected = selectedAPTs.includes(apt.id);
          const isFiltering = selectedAPTs.length > 0;

          return (
            <button
              key={apt.id}
              className={`apt-item ${isSelected ? 'apt-selected' : ''} ${isFiltering && !isSelected ? 'apt-dimmed' : ''}`}
              onClick={() => onToggleAPT(apt.id)}
              style={{ '--apt-color': apt.color }}
            >
              <div className="apt-color-bar" style={{ background: apt.color }} />

              <div className="apt-main">
                <div className="apt-header-row">
                  <span className="apt-id">{apt.id}</span>
                  <span className="apt-alias">{apt.alias}</span>
                  <span className={`apt-severity sev-${apt.severity.toLowerCase()}`}>
                    {apt.severity}
                  </span>
                </div>

                <div className="apt-meta">
                  <span className="apt-country">{apt.country}</span>
                  <div className="apt-activity">
                    <Activity size={10} />
                    <div className="activity-bar">
                      <div
                        className="activity-fill"
                        style={{
                          width: `${apt.activityLevel * 100}%`,
                          background: apt.color,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="apt-techniques">
                  {apt.aiTechniques.slice(0, 2).map(t => (
                    <span key={t} className="technique-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="apt-stats">
                <span className="apt-count" style={{ color: apt.color }}>{count}</span>
                <ChevronRight size={12} className="apt-arrow" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
