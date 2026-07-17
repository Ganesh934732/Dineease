// Architectural-style top-down floor plan of the restaurant.
// Each zone is a clickable room; clicking it opens the zoomed ZoneDetailView.

// Layout geometry for each zone on the 1000x700 blueprint canvas
const ZONE_RECTS = {
  'VIP Lounge': { x: 10, y: 50, w: 240, h: 210, label: 'VIP LOUNGE' },
  'Main Dining': { x: 260, y: 50, w: 490, h: 430, label: 'MAIN DINING' },
  'Family Area': { x: 760, y: 50, w: 230, h: 210, label: 'FAMILY AREA' },
  'Couple Area': { x: 10, y: 270, w: 240, h: 210, label: 'COUPLE AREA' },
  'Outdoor Dining': { x: 760, y: 270, w: 230, h: 210, label: 'OUTDOOR GARDEN' },
  Rooftop: { x: 10, y: 490, w: 240, h: 170, label: 'ROOFTOP DINING' },
  Kitchen: { x: 260, y: 490, w: 240, h: 170, label: 'KITCHEN', static: true },
  'Private Dining': { x: 510, y: 490, w: 240, h: 170, label: 'PRIVATE ROOMS' },
  'Party Hall': { x: 760, y: 490, w: 230, h: 170, label: 'PARTY HALL' },
};

const STATUS_COLOR = {
  Available: '#4caf50',
  Occupied: '#d9534f',
  Reserved: '#f0ad4e',
  Maintenance: '#8a8a8a',
};

// Decorative furniture dots scattered inside each room (purely visual)
const decorTables = (rect, count) => {
  const dots = [];
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const padX = rect.w / (cols + 1);
  const padY = (rect.h - 36) / (rows + 1);
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (n >= count) break;
      const cx = rect.x + padX * (c + 1);
      const cy = rect.y + 36 + padY * (r + 1);
      dots.push({ cx, cy, key: `${rect.label}-${n}` });
      n++;
    }
  }
  return dots;
};

const RestaurantFloorPlan = ({ tables, onZoneClick }) => {
  const zoneStats = (zoneName) => {
    const zoneTables = tables.filter((t) => t.zone === zoneName);
    const available = zoneTables.filter((t) => t.status === 'Available').length;
    return { total: zoneTables.length, available };
  };

  return (
    <div className="floorplan-svg-wrap">
      <svg viewBox="0 0 1000 700" className="floorplan-svg" preserveAspectRatio="xMidYMid meet">
        {/* Outer building outline */}
        <rect x="2" y="2" width="996" height="696" rx="14" className="fp-outline" />

        {/* Main Entrance marker */}
        <g className="fp-static">
          <rect x="430" y="2" width="140" height="34" rx="6" className="fp-static-box" />
          <text x="500" y="23" textAnchor="middle" className="fp-static-label">
            MAIN ENTRANCE
          </text>
        </g>

        {/* Reception */}
        <g className="fp-static">
          <rect x="580" y="2" width="130" height="34" rx="6" className="fp-static-box" />
          <text x="645" y="23" textAnchor="middle" className="fp-static-label">
            RECEPTION DESK
          </text>
        </g>

        {/* Waiting Lounge */}
        <g className="fp-static">
          <rect x="280" y="2" width="140" height="34" rx="6" className="fp-static-box" />
          <text x="350" y="23" textAnchor="middle" className="fp-static-label">
            WAITING LOUNGE
          </text>
        </g>

        {/* Zones */}
        {Object.entries(ZONE_RECTS).map(([zoneName, rect]) => {
          if (rect.static) {
            // Kitchen -- non-clickable static block
            return (
              <g key={zoneName} className="fp-static">
                <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} rx="10" className="fp-static-box" />
                <text x={rect.x + rect.w / 2} y={rect.y + 24} textAnchor="middle" className="fp-static-label">
                  {rect.label}
                </text>
                {[0, 1, 2].map((i) => (
                  <rect
                    key={i}
                    x={rect.x + 30 + i * 60}
                    y={rect.y + rect.h / 2 - 15}
                    width="40"
                    height="40"
                    rx="4"
                    className="fp-kitchen-unit"
                  />
                ))}
              </g>
            );
          }

          const { total, available } = zoneStats(zoneName);
          const dots = decorTables(rect, Math.min(total || 4, 8));

          return (
            <g
              key={zoneName}
              className="fp-zone-group"
              onClick={() => onZoneClick(zoneName)}
              tabIndex={0}
              role="button"
              aria-label={`Explore ${zoneName}`}
            >
              <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} rx="12" className="fp-zone-rect" />
              <text x={rect.x + rect.w / 2} y={rect.y + 26} textAnchor="middle" className="fp-zone-label">
                {rect.label}
              </text>

              {dots.map((d) => (
                <rect
                  key={d.key}
                  x={d.cx - 14}
                  y={d.cy - 14}
                  width="28"
                  height="28"
                  rx="6"
                  className="fp-table-dot"
                />
              ))}

              <g className="fp-badge">
                <rect x={rect.x + rect.w - 78} y={rect.y + rect.h - 30} width="68" height="22" rx="11" className="fp-badge-bg" />
                <circle
                  cx={rect.x + rect.w - 64}
                  cy={rect.y + rect.h - 19}
                  r="4"
                  fill={available > 0 ? STATUS_COLOR.Available : STATUS_COLOR.Occupied}
                />
                <text x={rect.x + rect.w - 54} y={rect.y + rect.h - 15} className="fp-badge-text">
                  {available}/{total}
                </text>
              </g>
            </g>
          );
        })}

        {/* Service Corridor / footer */}
        <g className="fp-static">
          <rect x="2" y="664" width="996" height="34" rx="6" className="fp-static-box dim" />
          <text x="150" y="685" textAnchor="middle" className="fp-static-label">
            SERVICE CORRIDOR
          </text>
          <text x="500" y="685" textAnchor="middle" className="fp-static-label">
            WASHROOMS · ELEVATOR · STAIRCASE
          </text>
          <text x="880" y="685" textAnchor="middle" className="fp-static-label">
            EMERGENCY EXIT
          </text>
        </g>

        {/* Parking entrance marker */}
        <g className="fp-static">
          <text x="60" y="690" textAnchor="middle" className="fp-static-sublabel">
            Parking Entrance
          </text>
        </g>
      </svg>

      <div className="floorplan-legend-row">
        {Object.entries(STATUS_COLOR).map(([key, color]) => (
          <div key={key} className="fp-legend-item">
            <span className="fp-legend-dot" style={{ background: color }} />
            {key}
          </div>
        ))}
        <div className="fp-legend-item">
          <span className="fp-legend-dot" style={{ background: '#3b82f6' }} />
          Selected
        </div>
      </div>

      <style>{FLOORPLAN_STYLES}</style>
    </div>
  );
};

const FLOORPLAN_STYLES = `
.floorplan-svg-wrap {
  width: 100%;
}
.floorplan-svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 14px;
  background: radial-gradient(circle at 50% 0%, rgba(212,175,55,0.05), #0e0e12 70%);
}

.fp-outline {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 2;
}

.fp-static-box {
  fill: rgba(255,255,255,0.02);
  stroke: var(--color-border);
  stroke-width: 1;
  stroke-dasharray: 4 3;
}
.fp-static-box.dim { fill: rgba(255,255,255,0.015); }
.fp-static-label {
  fill: var(--color-text-muted);
  font-size: 11px;
  letter-spacing: 0.12em;
  font-family: var(--font-sans);
  text-transform: uppercase;
}
.fp-static-sublabel {
  fill: var(--color-text-muted);
  font-size: 10px;
  font-family: var(--font-sans);
  opacity: 0.7;
}
.fp-kitchen-unit {
  fill: none;
  stroke: var(--color-gold-dark);
  stroke-width: 1.5;
}

.fp-zone-group {
  cursor: pointer;
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.25s;
}
.fp-zone-rect {
  fill: rgba(212,175,55,0.045);
  stroke: var(--color-gold-dark);
  stroke-width: 1.5;
  transition: fill 0.25s, stroke 0.25s, filter 0.25s;
}
.fp-zone-group:hover .fp-zone-rect,
.fp-zone-group:focus .fp-zone-rect {
  fill: rgba(212,175,55,0.14);
  stroke: var(--color-gold);
  filter: drop-shadow(0 0 14px rgba(212,175,55,0.35));
}
.fp-zone-group:hover {
  transform: scale(1.015);
}
.fp-zone-label {
  fill: var(--color-gold-light);
  font-family: var(--font-serif);
  font-size: 15px;
  letter-spacing: 0.08em;
  font-weight: 700;
}
.fp-table-dot {
  fill: rgba(212,175,55,0.18);
  stroke: var(--color-gold-dark);
  stroke-width: 1;
}
.fp-badge-bg {
  fill: rgba(0,0,0,0.45);
}
.fp-badge-text {
  fill: var(--color-text);
  font-size: 11px;
  font-family: var(--font-sans);
  font-weight: 600;
}

.floorplan-legend-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 14px;
  font-size: 12.5px;
  color: var(--color-text-muted);
}
.fp-legend-item { display: flex; align-items: center; gap: 6px; }
.fp-legend-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
`;

export default RestaurantFloorPlan;
