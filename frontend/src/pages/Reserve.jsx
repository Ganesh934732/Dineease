import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  Crown,
  Heart,
  UsersRound,
  Eye,
  TreePine,
  Lock,
  LayoutGrid,
  Sparkles,
  ShieldCheck,
  Hourglass,
  ClipboardCheck,
  Headphones,
  Mic2,
} from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import RestaurantFloorPlan from '../components/RestaurantFloorPlan';
import ZoneDetailView from '../components/ZoneDetailView';

const STATUS_META = {
  Available: { dot: '#4caf50', bg: '#16321c', border: '#3e7d49', label: 'Available' },
  Occupied: { dot: '#d9534f', bg: '#3a1f1f', border: '#a14642', label: 'Occupied' },
  Reserved: { dot: '#f0ad4e', bg: '#3a341f', border: '#b08d3f', label: 'Reserved' },
  Maintenance: { dot: '#8a8a8a', bg: '#2a2a2a', border: '#5a5a5a', label: 'Maintenance' },
};
const SELECTED_META = { dot: '#3b82f6', bg: 'rgba(59,130,246,0.18)', border: '#3b82f6', label: 'Selected' };

const ZONES = [
  { key: 'All Areas', icon: LayoutGrid },
  { key: 'Main Dining', icon: Sparkles },
  { key: 'VIP Lounge', icon: Crown },
  { key: 'Family Area', icon: UsersRound },
  { key: 'Couple Area', icon: Heart },
  { key: 'Outdoor Dining', icon: TreePine },
  { key: 'Rooftop', icon: Sparkles },
  { key: 'Private Dining', icon: Lock },
  { key: 'Party Hall', icon: Mic2 },
];

const todayStr = () => new Date().toISOString().split('T')[0];

const Reserve = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [view, setView] = useState('overview'); // 'overview' or a zone name

  const [date, setDate] = useState(todayStr());
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [servingPreference, setServingPreference] = useState('Serve After Arrival');
  const [servingTime, setServingTime] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    api
      .get('/tables')
      .then(({ data }) => setTables(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load tables'))
      .finally(() => setLoading(false));
  }, []);

  const refreshTables = async () => {
    const { data } = await api.get('/tables');
    setTables(data);
  };

  const handleFindTables = (e) => {
    e?.preventDefault();
    setSelectedTable(null);
  };

  const handleConfirm = async () => {
    setError('');

    if (!user) {
      navigate('/login', { state: { from: '/reserve' } });
      return;
    }
    if (!selectedTable) {
      setError('Please select a table from the floor plan');
      return;
    }
    if (!date || !time) {
      setError('Please choose a date and time');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post('/reservations', {
        tableId: selectedTable._id,
        date,
        time,
        guests,
        specialRequests,
        servingPreference,
        servingTime,
      });
      localStorage.setItem('dineease_pending_reservation', data._id);
      setSuccess(data);
      setSelectedTable(null);
      await refreshTables();
    } catch (err) {
      setError(err.response?.data?.message || 'Reservation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const eligibleTables = useMemo(() => tables.filter((t) => t.capacity >= guests), [tables, guests]);

  if (success) {
    return (
      <div className="page-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="card" style={{ maxWidth: '480px', textAlign: 'center' }}>
          <CheckCircle size={48} color="var(--color-gold)" style={{ margin: '0 auto 16px' }} />
          <h2 className="section-title" style={{ color: 'var(--color-gold)', fontSize: '26px' }}>
            Table Held — Almost There!
          </h2>
          <div className="divider-gold" />
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Your reservation ID is <strong style={{ color: 'var(--color-cream)' }}>{success.reservationId}</strong>
          </p>
          {success.qrCode && (
            <img
              src={success.qrCode}
              alt="Reservation QR Code"
              style={{ width: '180px', margin: '0 auto 16px', borderRadius: '8px', background: '#fff', padding: '10px' }}
            />
          )}
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            <strong style={{ color: 'var(--color-gold-light)' }}>Status: Pending Payment.</strong> Add dishes to your
            cart and complete payment to confirm this reservation. Your QR check-in code will be active once payment
            is complete.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-solid" onClick={() => navigate('/menu')}>
              Pre-Order Food
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap reserve-page">
      <div className="container">
        {/* Header */}
        <div className="reserve-header">
          <div className="reserve-header-left">
            <div className="reserve-logo">
              <Crown size={26} color="var(--color-gold)" />
            </div>
            <div>
              <h1 className="reserve-title">Select Your Table</h1>
              <p className="reserve-subtitle">Choose your preferred table from the layout below</p>
            </div>
          </div>

          <div className="reserve-legend">
            {Object.entries(STATUS_META).map(([key, val]) => (
              <div key={key} className="legend-item">
                <span className="legend-dot" style={{ background: val.dot }} />
                {val.label}
              </div>
            ))}
            <div className="legend-item">
              <span className="legend-dot" style={{ background: SELECTED_META.dot }} />
              {SELECTED_META.label}
            </div>
          </div>

          <div className="reserve-header-right">
            <button className="btn btn-ghost btn-sm">
              <Headphones size={14} /> Need Help?
            </button>
            <button className="btn btn-sm" onClick={() => navigate('/dashboard')}>
              <ClipboardCheck size={14} /> My Reservations
            </button>
          </div>
        </div>

        <div className="reserve-layout">
          {/* Left: Reservation Details + Areas */}
          <aside className="reserve-sidebar">
            <div className="card reserve-card">
              <h3 className="reserve-card-title">Reservation Details</h3>
              <form onSubmit={handleFindTables}>
                <div className="form-group">
                  <label>
                    <Calendar size={13} style={{ marginRight: 4 }} /> Date
                  </label>
                  <input type="date" required value={date} min={todayStr()} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>
                    <Clock size={13} style={{ marginRight: 4 }} /> Time
                  </label>
                  <input type="time" required value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>
                    <Users size={13} style={{ marginRight: 4 }} /> Guests
                  </label>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} Guest{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-solid" style={{ width: '100%' }}>
                  Find Available Tables
                </button>
              </form>
            </div>

            <div className="card reserve-card">
              <h3 className="reserve-card-title">Areas</h3>
              <nav className="zone-nav">
                {ZONES.map(({ key, icon: Icon }) => (
                  <button
                    key={key}
                    className={`zone-btn ${view === key || (key === 'All Areas' && view === 'overview') ? 'active' : ''}`}
                    onClick={() => setView(key === 'All Areas' ? 'overview' : key)}
                  >
                    <Icon size={15} /> {key}
                  </button>
                ))}
              </nav>
            </div>

            <div className="card reserve-card tips-card">
              <h3 className="reserve-card-title">
                <Sparkles size={14} style={{ marginRight: 6 }} /> Tips
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                Green tables are available. You can select any green table that meets your guest count.
                {guests > 0 && (
                  <>
                    {' '}
                    <strong style={{ color: 'var(--color-gold-light)' }}>
                      {eligibleTables.length} table{eligibleTables.length !== 1 ? 's' : ''}
                    </strong>{' '}
                    can seat {guests} guest{guests > 1 ? 's' : ''}.
                  </>
                )}
              </p>
            </div>
          </aside>

          {/* Center: Floor plan / Zone detail */}
          <main className="reserve-floorplan">
            {loading ? (
              <div className="spinner" />
            ) : view === 'overview' ? (
              <RestaurantFloorPlan tables={tables} onZoneClick={(zone) => setView(zone)} />
            ) : (
              <ZoneDetailView
                zone={view}
                tables={tables.filter((t) => t.zone === view)}
                guests={guests}
                selectedTable={selectedTable}
                onSelectTable={setSelectedTable}
                onBack={() => setView('overview')}
              />
            )}
          </main>

          {/* Right: Selected table panel */}
          <aside className="reserve-summary">
            <div className="card reserve-card">
              <h3 className="reserve-card-title">Selected Table</h3>

              {selectedTable ? (
                <>
                  <div className="selected-image-wrap">
                    <img src={selectedTable.image} alt={selectedTable.tableNumber} />
                    <span className="selected-badge">{selectedTable.tableNumber}</span>
                  </div>

                  <h4 className="selected-table-name">Table {selectedTable.tableNumber}</h4>
                  <p className="selected-table-zone">{selectedTable.zone}</p>

                  <div className="selected-detail-row">
                    <span>
                      <Users size={13} /> Capacity
                    </span>
                    <strong>{selectedTable.capacity} Guests</strong>
                  </div>
                  <div className="selected-detail-row">
                    <span>
                      <Eye size={13} /> View
                    </span>
                    <strong>{selectedTable.view}</strong>
                  </div>
                  <div className="selected-detail-row">
                    <span>
                      <LayoutGrid size={13} /> Table Type
                    </span>
                    <strong>{selectedTable.tableType}</strong>
                  </div>
                  <div className="selected-detail-row">
                    <span>
                      <Sparkles size={13} /> Minimum Spend
                    </span>
                    <strong>₹{selectedTable.minimumSpend}</strong>
                  </div>
                  <div className="selected-detail-row">
                    <span>
                      <Hourglass size={13} /> Status
                    </span>
                    <strong style={{ color: SELECTED_META.dot }}>Selected</strong>
                  </div>

                  <div className="layout-preview-box">
                    <span className="layout-preview-label">Layout Preview</span>
                    <div className="layout-preview-table">
                      {Array.from({ length: Math.min(selectedTable.capacity, 8) }).map((_, i) => (
                        <span key={i} className={`chair chair-${i}`} />
                      ))}
                      <div className="table-shape" />
                    </div>
                  </div>

                  {error && <p className="error-text" style={{ marginTop: '10px' }}>{error}</p>}

                  <button className="btn btn-solid" style={{ width: '100%', marginTop: '14px' }} onClick={handleConfirm} disabled={submitting}>
                    {submitting ? 'Booking...' : 'Confirm Selection'}
                  </button>
                  <button className="btn btn-ghost" style={{ width: '100%', marginTop: '8px' }} onClick={() => setSelectedTable(null)}>
                    Choose Another Table
                  </button>
                </>
              ) : (
                <div className="no-table-selected">
                  <LayoutGrid size={32} color="var(--color-text-muted)" />
                  <p>No table selected yet. Click a zone on the floor plan to explore it and pick a table.</p>
                  {error && <p className="error-text">{error}</p>}
                </div>
              )}
            </div>

            {/* Extra reservation fields */}
            <div className="card reserve-card">
              <h3 className="reserve-card-title">Dining Preferences</h3>
              <div className="form-group">
                <label>Food Scheduling</label>
                <select value={servingPreference} onChange={(e) => setServingPreference(e.target.value)}>
                  <option>Serve Immediately</option>
                  <option>Serve After Arrival</option>
                  <option>Serve Course Wise</option>
                  <option>Serve At Specific Time</option>
                </select>
              </div>
              {servingPreference === 'Serve At Specific Time' && (
                <div className="form-group">
                  <label>Specific Serving Time</label>
                  <input type="time" value={servingTime} onChange={(e) => setServingTime(e.target.value)} />
                </div>
              )}
              <div className="form-group">
                <label>Special Requests</label>
                <textarea
                  rows="3"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Window seating, birthday celebration, allergies, etc."
                />
              </div>
              {!user && (
                <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  You'll be asked to log in before confirming your reservation.
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* Bottom feature strip */}
        <div className="reserve-footer-strip">
          {[
            { icon: <Clock size={18} />, title: 'Real-time Availability', desc: 'Live table status updates' },
            { icon: <CheckCircle size={18} />, title: 'Instant Confirmation', desc: 'Get confirmed in seconds' },
            { icon: <Sparkles size={18} />, title: 'Pre-order Food', desc: 'Order in advance & save time' },
            { icon: <ShieldCheck size={18} />, title: 'Secure Payment', desc: '100% secure transactions' },
            { icon: <Hourglass size={18} />, title: 'No Waiting Time', desc: 'Enjoy your meal hassle-free' },
          ].map((f) => (
            <div className="footer-strip-item" key={f.title}>
              <div className="footer-strip-icon">{f.icon}</div>
              <div>
                <strong>{f.title}</strong>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{RESERVE_STYLES}</style>
    </div>
  );
};

const RESERVE_STYLES = `
.reserve-page { padding-top: 100px; }
@media (max-width: 600px) {
  .reserve-page { padding-top: 84px; }
}

.reserve-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}
.reserve-header-left { display: flex; align-items: center; gap: 14px; }
.reserve-logo {
  width: 46px; height: 46px; border-radius: 50%;
  border: 2px solid var(--color-gold);
  display: flex; align-items: center; justify-content: center;
  background: radial-gradient(circle, rgba(212,175,55,0.12), transparent);
  flex-shrink: 0;
}
.reserve-title {
  font-family: var(--font-serif);
  font-size: 26px;
  letter-spacing: 0.05em;
  color: var(--color-cream);
}
.reserve-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.reserve-legend {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12.5px;
  color: var(--color-text-muted);
}
.legend-item { display: flex; align-items: center; gap: 6px; }
.legend-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }

.reserve-header-right { display: flex; gap: 10px; }

.reserve-layout {
  display: grid;
  grid-template-columns: 260px 1fr 320px;
  gap: 24px;
  align-items: start;
}
@media (max-width: 1200px) {
  .reserve-layout { grid-template-columns: 1fr; }
}

.reserve-card { padding: 20px; }
.reserve-card-title {
  font-family: var(--font-serif);
  font-size: 16px;
  letter-spacing: 0.04em;
  color: var(--color-gold-light);
  margin-bottom: 14px;
}

.zone-nav { display: flex; flex-direction: column; gap: 6px; }
.zone-btn {
  display: flex; align-items: center; gap: 10px;
  background: transparent;
  border: 1px solid transparent;
  color: var(--color-text-muted);
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 13px;
  text-align: left;
  transition: all 0.2s;
}
.zone-btn:hover { background: rgba(212,175,55,0.06); color: var(--color-text); }
.zone-btn.active {
  background: linear-gradient(135deg, rgba(212,175,55,0.22), rgba(156,124,31,0.1));
  border-color: var(--color-gold);
  color: var(--color-gold-light);
}

.tips-card { background: rgba(212,175,55,0.04); }

.reserve-floorplan {
  background: linear-gradient(135deg, #0e0e12, #16161c);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 20px;
  position: relative;
  min-height: calc(100vh - 280px);
  display: flex;
  align-items: center;
  justify-content: center;
}
@media (max-width: 1200px) {
  .reserve-floorplan {
    min-height: auto;
  }
}

/* Selected table panel */
.selected-image-wrap {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  height: 140px;
  margin-bottom: 14px;
}
.selected-image-wrap img { width: 100%; height: 100%; object-fit: cover; }
.selected-badge {
  position: absolute;
  top: 10px; right: 10px;
  background: #3b82f6;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
}
.selected-table-name {
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--color-cream);
}
.selected-table-zone {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 14px;
}
.selected-detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
}
.selected-detail-row span { display: flex; align-items: center; gap: 6px; }
.selected-detail-row strong { color: var(--color-text); }

.layout-preview-box {
  margin-top: 16px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 16px;
  text-align: center;
}
.layout-preview-label {
  font-size: 11px;
  letter-spacing: 0.15em;
  color: var(--color-text-muted);
  text-transform: uppercase;
}
.layout-preview-table {
  position: relative;
  width: 110px;
  height: 90px;
  margin: 16px auto 0;
}
.table-shape {
  position: absolute;
  inset: 22px;
  background: linear-gradient(135deg, #6b4a26, #4a3118);
  border-radius: 4px;
  border: 1px solid var(--color-gold-dark);
}
.chair {
  position: absolute;
  width: 14px; height: 14px;
  background: var(--color-gold-dark);
  border-radius: 3px;
}
.chair-0 { top: -2px; left: 30px; }
.chair-1 { top: -2px; left: 60px; }
.chair-2 { bottom: -2px; left: 30px; }
.chair-3 { bottom: -2px; left: 60px; }
.chair-4 { left: -2px; top: 28px; }
.chair-5 { left: -2px; top: 50px; }
.chair-6 { right: -2px; top: 28px; }
.chair-7 { right: -2px; top: 50px; }

.no-table-selected {
  text-align: center;
  padding: 30px 10px;
  color: var(--color-text-muted);
  font-size: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.reserve-footer-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 32px;
  border-top: 1px solid var(--color-border);
  padding-top: 24px;
}
.footer-strip-item { display: flex; gap: 12px; align-items: flex-start; }
.footer-strip-icon {
  color: var(--color-gold);
  background: rgba(212,175,55,0.08);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.footer-strip-item strong { font-size: 13px; display: block; margin-bottom: 2px; }
.footer-strip-item p { font-size: 12px; color: var(--color-text-muted); }
`;

export default Reserve;
