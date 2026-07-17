import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  const applyCoupon = async () => {
    setCouponMessage('');
    if (!couponCode.trim()) return;
    try {
      const { data } = await api.get(`/coupons/validate/${couponCode.trim()}`, {
        params: { amount: totalAmount },
      });
      setDiscount(data.discount);
      setCouponMessage(`Coupon applied! You saved ₹${data.discount.toFixed(2)}`);
    } catch (err) {
      setDiscount(0);
      setCouponMessage(err.response?.data?.message || 'Invalid coupon');
    }
  };

  const finalAmount = Math.max(0, totalAmount - discount);

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    if (items.length === 0) return;

    setError('');
    setPlacing(true);
    try {
      const pendingReservation = localStorage.getItem('dineease_pending_reservation') || undefined;

      // 1. Create the order (starts as Payment Pending)
      const { data: order } = await api.post('/orders', {
        items: items.map((i) => ({
          menuItem: i.menuItem,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
          specialInstructions: i.specialInstructions,
        })),
        reservation: pendingReservation,
        isPreOrder: true,
        paymentMethod,
      });

      // 2. Pay for the order -- only after this succeeds is the order
      //    "Paid" and any linked reservation flips from Pending -> Confirmed.
      const { data: paymentResult } = await api.post('/payments', {
        orderId: order._id,
        method: paymentMethod,
        amount: finalAmount,
      });

      setPlacedOrder(paymentResult.order);
      if (paymentResult.reservation) {
        setConfirmedReservation(paymentResult.reservation);
        localStorage.removeItem('dineease_pending_reservation');
      }
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed — please try again');
    } finally {
      setPlacing(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="page-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="card" style={{ maxWidth: '460px', textAlign: 'center' }}>
          <ShoppingBag size={42} color="var(--color-gold)" style={{ margin: '0 auto 16px' }} />
          <h2 className="section-title" style={{ color: 'var(--color-gold)', fontSize: '24px' }}>
            Payment Successful!
          </h2>
          <div className="divider-gold" />
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Your pre-order totalling <strong style={{ color: 'var(--color-cream)' }}>₹{placedOrder.totalAmount}</strong>{' '}
            has been paid and sent to the kitchen.
          </p>
          {confirmedReservation && (
            <p style={{ fontSize: '13px', color: 'var(--color-gold-light)', marginBottom: '16px' }}>
              Reservation <strong>{confirmedReservation.reservationId}</strong> is now{' '}
              <strong>Confirmed</strong>. Your QR check-in code is active on your dashboard.
            </p>
          )}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link to="/dashboard" className="btn btn-solid">
              Track Order
            </Link>
            <Link to="/menu" className="btn btn-ghost">
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '12px', color: 'var(--color-gold)' }}>
            Pre-Order
          </p>
          <h1 className="section-title" style={{ fontSize: '40px', color: 'var(--color-cream)', marginTop: '8px' }}>
            Your Cart
          </h1>
          <div className="divider-gold" />
        </div>

        {localStorage.getItem('dineease_pending_reservation') && (
          <div
            className="card"
            style={{
              marginBottom: '20px',
              borderColor: 'var(--color-gold)',
              background: 'rgba(212,175,55,0.06)',
              fontSize: '14px',
            }}
          >
            You have a table reservation awaiting payment. Complete checkout below to confirm it.
          </div>
        )}

        {items.length === 0 ? (
          <div className="empty-state">
            <ShoppingBag size={40} style={{ marginBottom: '12px' }} />
            <p>Your cart is empty. Open the menu book to add some delicious dishes.</p>
            <Link to="/menu" className="btn btn-solid" style={{ marginTop: '20px' }}>
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="responsive-grid-2 ratio-cart">
            <div className="card">
              {items.map((item, idx) => (
                <div
                  key={`${item.menuItem}-${idx}`}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: idx < items.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '70px', height: '70px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontFamily: 'var(--font-serif)' }}>{item.name}</h4>
                    {item.specialInstructions && (
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                        Note: {item.specialInstructions}
                      </p>
                    )}
                    <p style={{ fontSize: '14px', color: 'var(--color-gold)', marginTop: '4px' }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => updateQuantity(item.menuItem, item.specialInstructions, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span style={{ minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => updateQuantity(item.menuItem, item.specialInstructions, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => removeItem(item.menuItem, item.specialInstructions)}
                  >
                    <Trash2 size={16} color="var(--color-danger)" />
                  </button>
                </div>
              ))}
            </div>

            <div className="card" style={{ alignSelf: 'start' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Order Summary</h3>

              <div className="form-group">
                <label>
                  <Tag size={13} style={{ marginRight: 4 }} /> Coupon Code
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. WELCOME20"
                    style={{ flex: 1 }}
                  />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={applyCoupon}>
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className={discount > 0 ? 'success-text' : 'error-text'}>{couponMessage}</p>
                )}
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <option>UPI</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Net Banking</option>
                  <option>Wallet</option>
                </select>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '12px', marginTop: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', color: 'var(--color-success)' }}>
                    <span>Discount</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 700, marginTop: '8px' }}>
                  <span>Total</span>
                  <span className="gold-text">₹{finalAmount.toFixed(2)}</span>
                </div>
              </div>

              {error && <p className="error-text" style={{ marginTop: '12px' }}>{error}</p>}

              <button
                className="btn btn-solid"
                style={{ width: '100%', marginTop: '16px' }}
                onClick={handlePlaceOrder}
                disabled={placing}
              >
                {placing ? 'Processing Payment...' : `Pay ₹${finalAmount.toFixed(2)} & Confirm`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
