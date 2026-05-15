import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';

const COLORS = [
  '#ff3b4e', '#ff5c6b', '#ff7a88', '#ff9500', '#ffb347',
  '#00d4ff', '#00bce0', '#00a0c0', '#0089a0', '#007280',
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <div className="tt-country">{payload[0].payload.name}</div>
        <div className="tt-value">{payload[0].value.toLocaleString()} attacks</div>
      </div>
    );
  }
  return null;
};

export default function TopAttacked({ countryStats }) {
  const top10 = Object.entries(countryStats)
    .map(([code, { name, count }]) => ({ code, name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return (
    <div className="panel top-attacked-panel">
      <div className="panel-header">
        <TrendingUp size={14} className="panel-icon" />
        <span>TOP 10 ATTACKED</span>
        <span className="panel-count">BY AI ATTACKS</span>
      </div>

      {top10.length === 0 ? (
        <div className="chart-placeholder">
          <div className="placeholder-text">Collecting attack data...</div>
          <div className="placeholder-bars">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="placeholder-bar" style={{ height: `${(5 - i) * 16}%` }} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={top10}
                layout="vertical"
                margin={{ top: 4, right: 40, left: 0, bottom: 4 }}
              >
                <XAxis
                  type="number"
                  tick={{ fill: '#4a7fa5', fontSize: 10, fontFamily: 'Share Tech Mono' }}
                  axisLine={{ stroke: '#0d2840' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  tick={{ fill: '#7ab0d0', fontSize: 10, fontFamily: 'Share Tech Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,212,255,0.05)' }} />
                <Bar dataKey="count" radius={[0, 3, 3, 0]} maxBarSize={16}>
                  {top10.map((entry, index) => (
                    <Cell
                      key={entry.code}
                      fill={COLORS[index % COLORS.length]}
                      style={{ filter: `drop-shadow(0 0 4px ${COLORS[index % COLORS.length]}60)` }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rank-list">
            {top10.map((entry, i) => (
              <div key={entry.code} className="rank-item">
                <span className={`rank-num rank-${i < 3 ? i + 1 : 'rest'}`}>#{i + 1}</span>
                <span className="rank-name">{entry.name}</span>
                <div className="rank-bar-bg">
                  <div
                    className="rank-bar-fill"
                    style={{
                      width: `${(entry.count / top10[0].count) * 100}%`,
                      background: COLORS[i % COLORS.length],
                    }}
                  />
                </div>
                <span className="rank-count" style={{ color: COLORS[i % COLORS.length] }}>
                  {entry.count}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
