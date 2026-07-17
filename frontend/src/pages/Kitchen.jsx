import { useState, useEffect } from 'react';
import { ChefHat, Clock, Check } from 'lucide-react';
import api from '../utils/api';

const ITEM_STATUSES = ['Pending', 'Preparing', 'Cooking', 'Ready', 'Served'];

const STATUS_STYLE = {
  Pending: { bg: 'rgba(255,255,255,0.04)', border: 'var(--color-border)', color: 'var(--color-text-muted)' },
  Preparing: { bg: 'rgba(59,130,246,0.12)', border: '#3b82f6', color: '#7fb1ff' },
  Cooking: { bg: 'rgba(240,173,78,0.12)', border: '#f0ad4e', color: '#f0ad4e' },
  Ready: { bg: 'rgba(76,175,80,0.12)', border: '#4caf50', color: '#7fd183' },
  Served: { bg: 'rgba(212,175,55,0.14)', border: 'var(--color-gold)', color: 'var(--color-gold-light)' },
};

const Kitchen = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingIds, setSavingIds] = useState({}); // itemId -> 'saving' | 'saved'

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders', { params: { status: '' } });
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, []);

  const updateItemStatus = async (orderId, itemId, status) => {
    // Optimistic update so the UI reflects the selection immediately
    setOrders((prev) =>
      prev.map((o) =>
        o._id !== orderId
          ? o
          : { ...o, items: o.items.map((it) => (it._id === itemId ? { ...it, status } : it)) }
      )
    );
    setSavingIds((prev) => ({ ...prev, [itemId]: 'saving' }));

    try {
      const { data: updatedOrder } = await api.put(`/orders/${orderId}/items/${itemId}/status`, { status });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? updatedOrder : o)));
      setSavingIds((prev) => ({ ...prev, [itemId]: 'saved' }));
      setTimeout(() => {
        setSavingIds((prev) => {
          const next = { ...prev };
          delete next[itemId];
          return next;
        });
      }, 1500);
    } catch (err) {
      console.error(err);
      setSavingIds((prev) => {
        const next = { ...prev };
        delete next[itemId];
        return next;
      });
      // Revert on failure
      fetchOrders();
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
        <h1 className="section-title" style={{ fontSize: '32px', color: 'var(--color-cream)', marginBottom: '6px' }}>
          <ChefHat size={28} style={{ marginRight: '10px', verticalAlign: 'middle' }} />
          Kitchen Dashboard
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '28px' }}>
          Incoming orders — tap a status to update each dish. Changes save automatically.
        </p>

        {orders.length === 0 ? (
          <div className="empty-state">
            <Clock size={36} style={{ marginBottom: '10px' }} />
            <p>No active orders right now.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {orders.map((order) => {
              const tableNumber = order.reservation?.table?.tableNumber;
              return (
                <div key={order._id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong>Order #{order._id.slice(-6).toUpperCase()}</strong>
                    <span className="badge badge-gold">{order.orderStatus}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                    {order.user?.fullName}
                    {tableNumber ? ` · Table ${tableNumber}` : ''}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {order.items.map((item) => (
                      <div key={item._id} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <strong style={{ fontSize: '14px' }}>
                            {item.name} × {item.quantity}
                          </strong>
                          {savingIds[item._id] === 'saving' && (
                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Saving…</span>
                          )}
                          {savingIds[item._id] === 'saved' && (
                            <span style={{ fontSize: '11px', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <Check size={12} /> Saved
                            </span>
                          )}
                        </div>
                        {item.specialInstructions && (
                          <p style={{ fontSize: '12px', color: 'var(--color-gold-light)', marginBottom: '8px' }}>
                            Note: {item.specialInstructions}
                          </p>
                        )}
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {ITEM_STATUSES.map((s) => {
                            const active = item.status === s;
                            const style = STATUS_STYLE[s];
                            return (
                              <button
                                key={s}
                                onClick={() => updateItemStatus(order._id, item._id, s)}
                                style={{
                                  fontSize: '11px',
                                  fontWeight: active ? 700 : 500,
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  border: `1px solid ${active ? style.border : 'var(--color-border)'}`,
                                  background: active ? style.bg : 'transparent',
                                  color: active ? style.color : 'var(--color-text-muted)',
                                  transition: 'all 0.15s',
                                  letterSpacing: '0.03em',
                                }}
                              >
                                {s}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Kitchen;
