import { useState, useMemo } from 'react';
import StatsBar from './components/StatsBar';
import AttackMap from './components/AttackMap';
import APTPanel from './components/APTPanel';
import AlertPanel from './components/AlertPanel';
import TopAttacked from './components/TopAttacked';
import CountryFilter from './components/CountryFilter';
import { useAttackSimulation } from './hooks/useAttackSimulation';

export default function App() {
  const [isPaused, setIsPaused] = useState(false);
  const [filterCountries, setFilterCountries] = useState([]);
  const [filterAPTs, setFilterAPTs] = useState([]);
  const [benchmark, setBenchmark] = useState(30);
  const [alertCount, setAlertCount] = useState(0);

  const { attacks, countryStats, aptStats, totalAttacks, attacksPerMinute, attackTrend } =
    useAttackSimulation({ isPaused, filterCountries, filterAPTs });

  const highlightedCountries = useMemo(
    () => new Set(attacks.map(a => a.to.code)),
    [attacks]
  );

  const handleToggleAPT = id => {
    setFilterAPTs(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const isBreached = attacksPerMinute >= benchmark;

  return (
    <div className={`app ${isBreached ? 'app-breach' : ''}`}>
      <StatsBar
        totalAttacks={totalAttacks}
        activeArcs={attacks.length}
        attacksPerMinute={attacksPerMinute}
        alertCount={alertCount}
        attackTrend={attackTrend}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(p => !p)}
      />

      <div className="main-layout">
        {/* Left: APT Panel */}
        <APTPanel
          aptStats={aptStats}
          selectedAPTs={filterAPTs}
          onToggleAPT={handleToggleAPT}
        />

        {/* Center: Map */}
        <div className="map-section">
          <CountryFilter
            filterCountries={filterCountries}
            onChangeFilter={setFilterCountries}
          />
          <AttackMap
            attacks={attacks}
            highlightedCountries={highlightedCountries}
          />

          {/* Live feed ticker */}
          <div className="live-feed">
            <span className="feed-label">LATEST</span>
            <div className="feed-scroll">
              {attacks.slice(-6).reverse().map(a => (
                <span key={a.id} className="feed-item" style={{ color: a.color }}>
                  {a.apt.id} → {a.to.name} [{a.type}]
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Alerts + Top 10 */}
        <div className="right-panel">
          <AlertPanel
            attacksPerMinute={attacksPerMinute}
            attackTrend={attackTrend}
            benchmark={benchmark}
            onSetBenchmark={setBenchmark}
          />
          <TopAttacked countryStats={countryStats} />
        </div>
      </div>
    </div>
  );
}
