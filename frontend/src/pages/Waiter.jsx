import { useState, useEffect } from 'react';
import { ConciergeBell, CheckCircle } from 'lucide-react';
import api from '../utils/api';

const Waiter = () => {
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [t, r, o] = await Promise.all([
        api.get('/tables'),
        api.get('/reservations'),
        api.get('/orders'),
      ]);
      setTables(t.data);
      setReservations(r.data.filter((res) => !res.arrived && res.status === 'Confirmed'));
      setOrders(o.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 15000);
    return () => clearInterval(interval);
  }, []);

  const checkIn = async (id) => {
    try {
      await api.post(`/reservations/${id}/checkin`);
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  const markServed = async (orderId, itemId) => {
    try {
      await api.put(`/orders/${orderId}/items/${itemId}/status`, { status: 'Served' });
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  const updateTableStatus = async (id, status) => {
    try {
      await api.put(`/tables/${id}`, { status });
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="page-wrap">
        <div className="spinner" />
      </div>
    );
  }

  const readyItems = orders.flatMap((o) =>
    o.items.filter((i) => i.status === 'Ready').map((i) => ({ ...i, orderId: o._id, customer: o.user?.fullName }))
  );

  return (
    <div className="page-wrap">
      <div className="container">
        <h1 className="section-title" style={{ fontSize: '32px', color: 'var(--color-cream)', marginBottom: '6px' }}>
          <ConciergeBell size={28} style={{ marginRight: '10px', verticalAlign: 'middle' }} />
          Waiter Dashboard
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '28px' }}>
          Check in guests, manage tables, and serve ready dishes.
        </p>

        <div className="responsive-grid-2 ratio-1-1">
          {/* Pending Check-ins */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Pending Check-Ins</h3>
            {reservations.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>No guests waiting to check in.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {reservations.map((r) => (
                  <div key={r._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{r.reservationId}</strong>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                        Table {r.table?.tableNumber} · {r.date} {r.time} · {r.guests} guests
                      </p>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{r.user?.fullName}</p>
                    </div>
                    <button className="btn btn-solid btn-sm" onClick={() => checkIn(r._id)}>
                      <CheckCircle size={14} /> Check In
                    </button>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontFamily: 'var(--font-serif)', margin: '28px 0 12px' }}>Ready to Serve</h3>
            {readyItems.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>No dishes ready right now.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {readyItems.map((item) => (
                  <div key={item._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{item.name} × {item.quantity}</strong>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{item.customer}</p>
                    </div>
                    <button className="btn btn-solid btn-sm" onClick={() => markServed(item.orderId, item._id)}>
                      Food Served
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tables */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '12px' }}>Active Tables</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
              {tables.map((t) => (
                <div key={t._id} className="card" style={{ textAlign: 'center', padding: '14px' }}>
                  <strong style={{ fontSize: '18px' }}>{t.tableNumber}</strong>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                    {t.capacity} seats · {t.zone}
                  </p>
                  <select value={t.status} onChange={(e) => updateTableStatus(t._id, e.target.value)} style={{ fontSize: '12px' }}>
                    <option>Available</option>
                    <option>Occupied</option>
                    <option>Reserved</option>
                    <option>Maintenance</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Waiter;
