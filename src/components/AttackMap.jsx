import { ComposableMap, Geographies, Geography, useMapContext } from 'react-simple-maps';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

function AttackArcs({ attacks }) {
  const { projection } = useMapContext();

  return (
    <g>
      {attacks.map(attack => {
        const { id, from, to, color, duration } = attack;
        const src = projection([from.lng, from.lat]);
        const dst = projection([to.lng, to.lat]);
        if (!src || !dst) return null;

        const [x1, y1] = src;
        const [x2, y2] = dst;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - dist * 0.35;
        const d = `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
        const arcDur = duration * 0.75;

        return (
          <g key={id}>
            {/* Arc line */}
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={1.5}
              strokeDasharray="1000"
              style={{
                animation: `drawArc ${arcDur}s linear forwards`,
                filter: `drop-shadow(0 0 4px ${color})`,
                opacity: 0.85,
              }}
            />
            {/* Traveling dot */}
            <circle cx={0} cy={0} r={4} fill={color}
              style={{ filter: `drop-shadow(0 0 8px ${color})` }}>
              <animateMotion dur={`${arcDur}s`} path={d} repeatCount="1" fill="freeze" />
            </circle>
            {/* Source marker */}
            <circle cx={x1} cy={y1} r={3} fill={color} opacity={0.6} />
            {/* Target impact rings */}
            <circle cx={x2} cy={y2} r={3} fill={color}>
              <animate attributeName="r" values="3;12;18" dur="1.2s" begin={`${arcDur}s`} fill="freeze" />
              <animate attributeName="opacity" values="0.9;0.3;0" dur="1.2s" begin={`${arcDur}s`} fill="freeze" />
            </circle>
            <circle cx={x2} cy={y2} r={3} fill="none" stroke={color} strokeWidth={1.5}>
              <animate attributeName="r" values="3;18;28" dur="1.5s" begin={`${arcDur}s`} fill="freeze" />
              <animate attributeName="opacity" values="0.6;0.2;0" dur="1.5s" begin={`${arcDur}s`} fill="freeze" />
            </circle>
          </g>
        );
      })}
    </g>
  );
}

export default function AttackMap({ attacks, highlightedCountries = new Set() }) {
  return (
    <div className="map-wrapper">
      <ComposableMap
        projectionConfig={{ scale: 153, center: [0, 0] }}
        style={{ width: '100%', height: '100%' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map(geo => {
              const isHighlighted = highlightedCountries.has(geo.id);
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isHighlighted ? '#0e2f50' : '#081929'}
                  stroke="#0d2840"
                  strokeWidth={0.4}
                  style={{
                    default: { outline: 'none', transition: 'fill 0.3s' },
                    hover: { fill: '#133a5e', outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              );
            })
          }
        </Geographies>
        <AttackArcs attacks={attacks} />
      </ComposableMap>

      {/* Grid overlay for cyber aesthetic */}
      <div className="map-grid-overlay" />
      <div className="map-scan-line" />
    </div>
  );
}
