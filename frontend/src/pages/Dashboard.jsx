import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Gift, Tag, Clock3, Star, BookmarkCheck } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const ORDER_STAGES = ['Placed', 'Preparing', 'Ready', 'Served', 'Completed'];

const Dashboard = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [reviewModal, setReviewModal] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    foodQuality: 5,
    service: 5,
    ambience: 5,
    cleanliness: 5,
    valueForMoney: 5,
    comment: '',
  });
  const [reviewMessage, setReviewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [res1, res2, res3, res4] = await Promise.all([
          api.get('/reservations/my'),
          api.get('/orders/my'),
          api.get('/menu/bookmarks/me'),
          api.get('/coupons/validate/WELCOME20').catch(() => null),
        ]);
        setReservations(res1.data);
        setOrders(res2.data);
        setBookmarks(res3.data);
        if (res4?.data) setCoupons([res4.data.coupon]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { reservation: reviewModal._id, ...reviewForm });
      setReviewMessage('Thank you for your feedback!');
      setTimeout(() => {
        setReviewModal(null);
        setReviewMessage('');
      }, 1200);
    } catch (err) {
      setReviewMessage(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="page-wrap">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="container">
        <h1 className="section-title" style={{ fontSize: '34px', color: 'var(--color-cream)', marginBottom: '6px' }}>
          Welcome, {user?.fullName}
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '28px' }}>
          Manage your reservations, track your orders and explore your rewards.
        </p>

        {/* Dashboard cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div className="card">
            <CalendarCheck size={24} color="var(--color-gold)" />
            <h3 style={{ marginTop: '10px', fontFamily: 'var(--font-serif)' }}>{reservations.length}</h3>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Upcoming / Past Reservations</p>
          </div>
          <div className="card">
            <Gift size={24} color="var(--color-gold)" />
            <h3 style={{ marginTop: '10px', fontFamily: 'var(--font-serif)' }}>{user?.loyaltyPoints || 0}</h3>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Loyalty Points</p>
          </div>
          <div className="card">
            <Tag size={24} color="var(--color-gold)" />
            <h3 style={{ marginTop: '10px', fontFamily: 'var(--font-serif)' }}>{coupons.length}</h3>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Active Coupons</p>
          </div>
          <div className="card">
            <BookmarkCheck size={24} color="var(--color-gold)" />
            <h3 style={{ marginTop: '10px', fontFamily: 'var(--font-serif)' }}>{bookmarks.length}</h3>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Bookmarked Dishes</p>
          </div>
        </div>

        <div className="responsive-grid-2 ratio-1_4-1">
          {/* Reservations & orders */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Reservations</h3>
            {reservations.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '24px' }}>
                No reservations yet. <Link to="/reserve" style={{ color: 'var(--color-gold)' }}>Book a table</Link>.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {reservations.map((r) => (
                  <div key={r._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <strong>{r.reservationId}</strong>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                        Table {r.table?.tableNumber} · {r.date} at {r.time} · {r.guests} guests
                      </p>
                      <span className={`badge ${r.status === 'Confirmed' ? 'badge-gold' : 'badge-outline'}`} style={{ marginTop: '6px' }}>
                        {r.status}
                      </span>
                      {r.arrived && (
                        <span className="badge badge-outline" style={{ marginLeft: '6px', marginTop: '6px' }}>
                          Checked In
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                      {r.qrCode && <img src={r.qrCode} alt="QR" style={{ width: '60px', borderRadius: '6px', background: '#fff', padding: '4px' }} />}
                      {r.status === 'Confirmed' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => setReviewModal(r)}>
                          <Star size={14} /> Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Live Order Tracking</h3>
            {orders.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                No orders yet. <Link to="/menu" style={{ color: 'var(--color-gold)' }}>Pre-order from the menu</Link>.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {orders.map((o) => {
                  const stageIdx = ORDER_STAGES.indexOf(o.orderStatus);
                  return (
                    <div key={o._id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
                        <strong>Order #{o._id.slice(-6).toUpperCase()}</strong>
                        <span className="gold-text">₹{o.totalAmount}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
                        {ORDER_STAGES.map((stage, idx) => (
                          <div
                            key={stage}
                            style={{
                              flex: 1,
                              minWidth: '60px',
                              textAlign: 'center',
                              padding: '6px 4px',
                              borderRadius: '6px',
                              fontSize: '11px',
                              background: idx <= stageIdx ? 'rgba(212,175,55,0.18)' : 'rgba(255,255,255,0.04)',
                              color: idx <= stageIdx ? 'var(--color-gold-light)' : 'var(--color-text-muted)',
                              border: idx <= stageIdx ? '1px solid var(--color-gold)' : '1px solid var(--color-border)',
                            }}
                          >
                            {stage}
                          </div>
                        ))}
                      </div>
                      <ul style={{ fontSize: '13px', color: 'var(--color-text-muted)', paddingLeft: '16px' }}>
                        {o.items.map((it, i) => (
                          <li key={i}>
                            {it.name} × {it.quantity} — <span style={{ color: 'var(--color-gold-light)' }}>{it.status}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar: bookmarks + coupons */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Bookmarked Dishes</h3>
            {bookmarks.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '24px' }}>
                Bookmark your favourite pages in the menu book.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                {bookmarks.map((b) => (
                  <div key={b._id} className="card" style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px' }}>
                    <img src={b.image} alt={b.name} style={{ width: '50px', height: '50px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div>
                      <strong style={{ fontSize: '14px' }}>{b.name}</strong>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>₹{b.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Available Coupons</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="card" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong className="gold-text">WELCOME20</strong>
                  <Clock3 size={14} color="var(--color-text-muted)" />
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  20% off on orders above ₹500
                </p>
              </div>
              <div className="card" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong className="gold-text">FLAT100</strong>
                  <Clock3 size={14} color="var(--color-text-muted)" />
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  Flat ₹100 off on orders above ₹1000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review modal */}
      {reviewModal && (
        <div className="modal-overlay" onClick={() => setReviewModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ position: 'relative' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Rate Your Experience</h3>
            <form onSubmit={submitReview}>
              {['foodQuality', 'service', 'ambience', 'cleanliness', 'valueForMoney'].map((field) => (
                <div className="form-group" key={field}>
                  <label style={{ textTransform: 'capitalize' }}>{field.replace(/([A-Z])/g, ' $1')}</label>
                  <select
                    value={reviewForm[field]}
                    onChange={(e) => setReviewForm({ ...reviewForm, [field]: Number(e.target.value) })}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} {'★'.repeat(n)}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <div className="form-group">
                <label>Comments</label>
                <textarea
                  rows="3"
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Tell us about your experience..."
                />
              </div>
              {reviewMessage && <p className="success-text" style={{ marginBottom: '10px' }}>{reviewMessage}</p>}
              <button type="submit" className="btn btn-solid" style={{ width: '100%' }}>
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
