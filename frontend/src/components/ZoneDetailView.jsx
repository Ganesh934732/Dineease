import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Users,
  Eye,
  LayoutGrid,
  Sparkles,
  MapPin,
  ChefHat,
  Wifi,
  Music,
  Wind,
  Crown,
  Sofa,
  Sun,
  Lock,
  Mic2,
  UtensilsCrossed,
} from 'lucide-react';

const STATUS_META = {
  Available: { bg: '#16321c', border: '#3e7d49', dot: '#4caf50' },
  Occupied: { bg: '#3a1f1f', border: '#a14642', dot: '#d9534f' },
  Reserved: { bg: '#3a341f', border: '#b08d3f', dot: '#f0ad4e' },
  Maintenance: { bg: '#2a2a2a', border: '#5a5a5a', dot: '#8a8a8a' },
};
const SELECTED_META = { bg: 'rgba(59,130,246,0.18)', border: '#3b82f6', dot: '#3b82f6' };

const AMENITY_ICON = {
  'Private Bar': Wifi,
  'Premium Service': Sparkles,
  'Ambient Lighting': Sun,
  'Plush Seating': Sofa,
  Candlelight: Sun,
  'Privacy Screen': Lock,
  'Romantic Ambiance': Sparkles,
  'Central AC': Wind,
  'Live Music Access': Music,
  'Standard Service': Sparkles,
  'Kids Play Corner': Sofa,
  'High Chairs Available': Sofa,
  'Spacious Seating': Sofa,
  'Open Sky': Sun,
  'Garden View': Eye,
  'Heaters Available': Sun,
  'Skyline View': Eye,
  'Open Bar Access': Wifi,
  'Evening Ambiance': Sun,
  'Dedicated Butler': Crown,
  'Soundproof Room': Lock,
  'Private Entrance': Lock,
  'AV Setup': Music,
  'Stage Access': Mic2,
  'Buffet Counter': UtensilsCrossed,
  'Dance Floor': Music,
  'AV & Sound System': Mic2,
};

const GALLERY_LABELS = ['360° View', 'Window View', 'Garden View', 'Ambient View'];

// Renders a small top-down "table with chairs" graphic -- one chair per seat,
// arranged evenly around an ellipse, with a central table shape colored by status.
const TableUnit = ({ table, meta }) => {
  const seats = Math.max(1, Math.min(table.capacity, 16));
  const isRound = table.tableType?.toLowerCase().includes('round');
  const chairs = [];
  const rx = 46; // % radius from center
  const ry = 46;
  for (let i = 0; i < seats; i++) {
    const angle = (2 * Math.PI * i) / seats - Math.PI / 2; // start at top
    const left = 50 + rx * Math.cos(angle);
    const top = 50 + ry * Math.sin(angle);
    chairs.push({ left, top, key: i });
  }

  return (
    <div className="table-unit">
      {chairs.map((c) => (
        <span
          key={c.key}
          className="table-chair"
          style={{ left: `${c.left}%`, top: `${c.top}%` }}
        />
      ))}
      <div
        className={`table-shape-center ${isRound ? 'round' : 'square'}`}
        style={{ background: meta.bg, borderColor: meta.border }}
      >
        <span className="table-shape-number">{table.tableNumber}</span>
        <span className="table-shape-cap">{table.capacity}p</span>
      </div>
    </div>
  );
};

const ZoneDetailView = ({ zone, tables, guests, selectedTable, onSelectTable, onBack }) => {
  const [previewTable, setPreviewTable] = useState(selectedTable || tables[0] || null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (selectedTable) setPreviewTable(selectedTable);
  }, [selectedTable]);

  useEffect(() => {
    setActiveImage(0);
  }, [previewTable]);

  const maxX = Math.max(...tables.map((t) => t.positionX || 1), 1);
  const maxY = Math.max(...tables.map((t) => t.positionY || 1), 1);

  return (
    <div className="zone-detail">
      <div className="zone-detail-header">
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <ArrowLeft size={15} /> Back to Floor Plan
        </button>
        <h2 className="zone-detail-title">{zone}</h2>
        <div className="zone-legend">
          {Object.entries(STATUS_META).map(([key, val]) => (
            <div key={key} className="zd-legend-item">
              <span className="zd-legend-dot" style={{ background: val.dot }} />
              {key}
            </div>
          ))}
          <div className="zd-legend-item">
            <span className="zd-legend-dot" style={{ background: SELECTED_META.dot }} />
            Selected
          </div>
        </div>
      </div>

      <div className="zone-detail-body">
        <div className="zone-room">
          <div
            className="zone-room-grid"
            style={{
              gridTemplateColumns: `repeat(${maxX}, 1fr)`,
              gridTemplateRows: `repeat(${maxY}, 1fr)`,
            }}
          >
            {tables.map((t) => {
              const isSelected = selectedTable?._id === t._id;
              const meta = isSelected ? SELECTED_META : STATUS_META[t.status] || STATUS_META.Available;
              const tooSmall = t.capacity < guests;
              const selectable = t.status === 'Available' && !tooSmall;
              return (
                <button
                  key={t._id}
                  className={`zone-table-tile ${previewTable?._id === t._id ? 'previewing' : ''}`}
                  style={{
                    gridColumn: t.positionX || 1,
                    gridRow: t.positionY || 1,
                    opacity: selectable || isSelected ? 1 : 0.5,
                    cursor: selectable ? 'pointer' : 'default',
                  }}
                  onClick={() => {
                    setPreviewTable(t);
                    if (selectable) onSelectTable(t);
                  }}
                  title={tooSmall ? `Seats only ${t.capacity} — needs ${guests}` : t.status}
                >
                  <TableUnit table={t} meta={meta} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="zone-side">
          {previewTable ? (
            <>
              <div className="zd-card">
                <div className="zd-card-header">
                  <h3>Table {previewTable.tableNumber}</h3>
                  <span
                    className="zd-status-pill"
                    style={{
                      color: (STATUS_META[previewTable.status] || STATUS_META.Available).dot,
                      borderColor: (STATUS_META[previewTable.status] || STATUS_META.Available).border,
                    }}
                  >
                    {selectedTable?._id === previewTable._id ? 'Selected' : previewTable.status}
                  </span>
                </div>

                <div className="zd-detail-grid">
                  <div className="zd-detail-item">
                    <Users size={14} />
                    <span>Capacity</span>
                    <strong>{previewTable.capacity} Guests</strong>
                  </div>
                  <div className="zd-detail-item">
                    <Eye size={14} />
                    <span>View</span>
                    <strong>{previewTable.view}</strong>
                  </div>
                  <div className="zd-detail-item">
                    <LayoutGrid size={14} />
                    <span>Table Type</span>
                    <strong>{previewTable.tableType}</strong>
                  </div>
                  <div className="zd-detail-item">
                    <Sparkles size={14} />
                    <span>Min. Spend</span>
                    <strong>₹{previewTable.minimumSpend}</strong>
                  </div>
                  <div className="zd-detail-item">
                    <MapPin size={14} />
                    <span>From Entrance</span>
                    <strong>{previewTable.distanceFromEntrance}m</strong>
                  </div>
                  <div className="zd-detail-item">
                    <ChefHat size={14} />
                    <span>From Kitchen</span>
                    <strong>{previewTable.distanceFromKitchen}m</strong>
                  </div>
                </div>

                {previewTable.amenities?.length > 0 && (
                  <div className="zd-amenities">
                    {previewTable.amenities.map((a) => {
                      const AmenityIcon = AMENITY_ICON[a] || Sparkles;
                      return (
                        <span key={a} className="zd-amenity-tag">
                          <AmenityIcon size={12} /> {a}
                        </span>
                      );
                    })}
                  </div>
                )}

                <button
                  className="btn btn-solid"
                  style={{ width: '100%', marginTop: '14px' }}
                  disabled={previewTable.status !== 'Available' || previewTable.capacity < guests}
                  onClick={() => onSelectTable(previewTable)}
                >
                  {selectedTable?._id === previewTable._id
                    ? 'Selected ✓'
                    : previewTable.status !== 'Available'
                    ? `Table ${previewTable.status}`
                    : previewTable.capacity < guests
                    ? `Seats only ${previewTable.capacity}`
                    : 'Select This Table'}
                </button>
              </div>

              <div className="zd-card">
                <h4 className="zd-gallery-title">Table Preview</h4>
                <div className="zd-gallery-main">
                  <img src={previewTable.galleryImages?.[activeImage] || previewTable.image} alt={previewTable.tableNumber} />
                </div>
                <div className="zd-gallery-thumbs">
                  {(previewTable.galleryImages || [previewTable.image]).map((img, idx) => (
                    <button
                      key={idx}
                      className={`zd-thumb ${activeImage === idx ? 'active' : ''}`}
                      onClick={() => setActiveImage(idx)}
                    >
                      <img src={img} alt={GALLERY_LABELS[idx] || `View ${idx + 1}`} />
                      <span>{GALLERY_LABELS[idx] || `View ${idx + 1}`}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="zd-card empty-state">
              <p>Select a table to see details and preview images.</p>
            </div>
          )}
        </div>
      </div>

      <style>{ZONE_DETAIL_STYLES}</style>
    </div>
  );
};

const ZONE_DETAIL_STYLES = `
.zone-detail {
  animation: zoomIn 0.4s ease;
  width: 100%;
}
@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.97); }
  to { opacity: 1; transform: scale(1); }
}

.zone-detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.zone-detail-title {
  font-family: var(--font-serif);
  font-size: 22px;
  color: var(--color-gold-light);
  letter-spacing: 0.04em;
  flex: 1;
}
.zone-legend {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--color-text-muted);
}
.zd-legend-item { display: flex; align-items: center; gap: 5px; }
.zd-legend-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }

.zone-detail-body {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 20px;
  min-height: calc(100vh - 280px);
}
@media (max-width: 980px) {
  .zone-detail-body { grid-template-columns: 1fr; min-height: auto; }
}

.zone-room {
  background: linear-gradient(135deg, #0e0e12, #16161c);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 420px;
}
.zone-room-grid {
  display: grid;
  gap: 36px;
  width: 100%;
  justify-items: center;
  align-items: center;
  justify-content: center;
}

/* Table-with-chairs visualization */
.zone-table-tile {
  border: none;
  background: transparent;
  padding: 0;
  transition: transform 0.15s;
}
.zone-table-tile:hover {
  transform: translateY(-3px) scale(1.03);
}
.table-unit {
  position: relative;
  width: 132px;
  height: 132px;
}
.table-chair {
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: var(--color-gold-dark);
  border: 1px solid rgba(241,217,139,0.4);
  transform: translate(-50%, -50%);
}
.table-shape-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 64px;
  height: 64px;
  border: 2px solid;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  box-shadow: inset 0 0 12px rgba(0,0,0,0.35);
}
.table-shape-center.round { border-radius: 50%; }
.table-shape-center.square { border-radius: 8px; }
.table-shape-number { font-size: 13px; }
.table-shape-cap {
  font-size: 9px;
  font-weight: 400;
  opacity: 0.85;
}
.zone-table-tile.previewing .table-shape-center {
  box-shadow: 0 0 0 3px var(--color-gold), inset 0 0 12px rgba(0,0,0,0.35);
}

.zone-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.zd-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 18px;
}
.zd-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.zd-card-header h3 {
  font-family: var(--font-serif);
  font-size: 18px;
  color: var(--color-cream);
}
.zd-status-pill {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid;
}

.zd-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.zd-detail-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  color: var(--color-text-muted);
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 8px 10px;
}
.zd-detail-item svg { color: var(--color-gold); margin-bottom: 2px; }
.zd-detail-item strong { color: var(--color-text); font-size: 13px; font-family: var(--font-sans); }

.zd-amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.zd-amenity-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 4px 10px;
  color: var(--color-text-muted);
}

.zd-gallery-title {
  font-family: var(--font-serif);
  font-size: 14px;
  color: var(--color-gold-light);
  margin-bottom: 10px;
}
.zd-gallery-main {
  border-radius: 8px;
  overflow: hidden;
  height: 160px;
  margin-bottom: 10px;
}
.zd-gallery-main img { width: 100%; height: 100%; object-fit: cover; }
.zd-gallery-thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.zd-thumb {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  overflow: hidden;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.zd-thumb.active { border-color: var(--color-gold); }
.zd-thumb img { width: 100%; height: 40px; object-fit: cover; }
.zd-thumb span {
  font-size: 9px;
  color: var(--color-text-muted);
  padding: 3px 2px;
  text-align: center;
}
`;

export default ZoneDetailView;
