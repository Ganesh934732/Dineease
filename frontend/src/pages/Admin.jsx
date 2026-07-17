import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  UtensilsCrossed,
  CalendarCheck,
  Tag,
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  IndianRupee,
  ShoppingBag,
  Armchair,
  Clock3,
  Receipt,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import api from '../utils/api';

const TABS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
  { key: 'reservations', label: 'Reservations', icon: CalendarCheck },
  { key: 'coupons', label: 'Coupons', icon: Tag },
  { key: 'analytics', label: 'Analytics', icon: TrendingUp },
];

const CATEGORIES = ['Veg', 'Non-Veg', 'Main Course', 'Desserts', 'Beverages', 'Combos', "Chef's Special", 'Seasonal Specials'];

const CHART_COLORS = ['#d4af37', '#9c7c1f', '#f1d98b', '#7fbf7f', '#f0ad4e', '#d9534f', '#3b82f6', '#a78bfa', '#4caf50', '#e0a96d'];

const emptyMenuItem = {
  name: '',
  category: 'Veg',
  subCategory: 'Starters',
  image: '',
  specialty: '',
  ingredients: '',
  preparationTime: 15,
  origin: '',
  spiceLevel: 'Mild',
  calories: 300,
  isChefRecommended: false,
  dietaryInfo: '',
  price: 100,
  pageOrder: 1,
};

const Admin = () => {
  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [topDishes, setTopDishes] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [revenueRange, setRevenueRange] = useState('daily');
  const [peakHours, setPeakHours] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [tableUtilization, setTableUtilization] = useState([]);
  const [waitTime, setWaitTime] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  const [menuForm, setMenuForm] = useState(emptyMenuItem);
  const [editingId, setEditingId] = useState(null);
  const [couponForm, setCouponForm] = useState({ code: '', type: 'Percentage', value: 10, minOrderAmount: 0, expiryDate: '' });

  const fetchAll = async () => {
    try {
      const [o, m, r, c] = await Promise.all([
        api.get('/analytics/overview'),
        api.get('/menu'),
        api.get('/reservations'),
        api.get('/coupons'),
      ]);
      setOverview(o.data);
      setMenuItems(m.data);
      setReservations(r.data);
      setCoupons(c.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAnalytics = async (range = revenueRange) => {
    setAnalyticsLoading(true);
    try {
      const [td, rev, ph, os, cs, tu, wt] = await Promise.all([
        api.get('/analytics/top-dishes'),
        api.get('/analytics/revenue', { params: { range } }),
        api.get('/analytics/peak-hours'),
        api.get('/analytics/order-status'),
        api.get('/analytics/category-sales'),
        api.get('/analytics/table-utilization'),
        api.get('/analytics/wait-time'),
      ]);
      setTopDishes(td.data);
      setRevenue(rev.data);
      setPeakHours(ph.data);
      setOrderStatus(os.data);
      setCategorySales(cs.data);
      setTableUtilization(tu.data);
      setWaitTime(wt.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  useEffect(() => {
    if (tab === 'analytics') {
      fetchAnalytics(revenueRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, revenueRange]);

  // ---------- Menu CRUD ----------
  const submitMenuItem = async (e) => {
    e.preventDefault();
    const payload = {
      ...menuForm,
      ingredients: menuForm.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
      dietaryInfo: menuForm.dietaryInfo
        ? menuForm.dietaryInfo.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      preparationTime: Number(menuForm.preparationTime),
      calories: Number(menuForm.calories),
      price: Number(menuForm.price),
      pageOrder: Number(menuForm.pageOrder),
    };
    try {
      if (editingId) {
        await api.put(`/menu/${editingId}`, payload);
      } else {
        await api.post('/menu', payload);
      }
      setMenuForm(emptyMenuItem);
      setEditingId(null);
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save menu item');
    }
  };

  const editMenuItem = (item) => {
    setEditingId(item._id);
    setMenuForm({
      ...item,
      ingredients: item.ingredients.join(', '),
      dietaryInfo: item.dietaryInfo.join(', '),
    });
  };

  const deleteMenuItem = async (id) => {
    if (!confirm('Delete this menu item?')) return;
    await api.delete(`/menu/${id}`);
    fetchAll();
  };

  // ---------- Reservations ----------
  const updateReservation = async (id, status) => {
    await api.put(`/reservations/${id}`, { status });
    fetchAll();
  };

  // ---------- Coupons ----------
  const submitCoupon = async (e) => {
    e.preventDefault();
    try {
      await api.post('/coupons', {
        ...couponForm,
        value: Number(couponForm.value),
        minOrderAmount: Number(couponForm.minOrderAmount),
        expiryDate: couponForm.expiryDate || undefined,
      });
      setCouponForm({ code: '', type: 'Percentage', value: 10, minOrderAmount: 0, expiryDate: '' });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create coupon');
    }
  };

  const deleteCoupon = async (id) => {
    await api.delete(`/coupons/${id}`);
    fetchAll();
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
        <h1 className="section-title" style={{ fontSize: '32px', color: 'var(--color-cream)', marginBottom: '20px' }}>
          Admin Dashboard
        </h1>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`btn ${tab === t.key ? 'btn-solid' : 'btn-ghost'} btn-sm`}
              onClick={() => setTab(t.key)}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && overview && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px' }}>{overview.totalOrders}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Total Orders</p>
            </div>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px' }}>{overview.totalReservations}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Total Reservations</p>
            </div>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px' }}>
                {overview.occupiedTables}/{overview.totalTables}
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Tables Occupied</p>
            </div>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px' }} className="gold-text">
                ₹{overview.totalRevenue.toFixed(0)}
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Total Revenue</p>
            </div>
          </div>
        )}

        {/* MENU MANAGEMENT */}
        {tab === 'menu' && (
          <div className="responsive-grid-2 ratio-1-1_2">
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>
                {editingId ? 'Edit Menu Item' : 'Add Menu Item'}
              </h3>
              <form onSubmit={submitMenuItem}>
                <div className="form-group">
                  <label>Dish Name</label>
                  <input required value={menuForm.name} onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })} />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Category</label>
                    <select value={menuForm.category} onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}>
                      {CATEGORIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Sub Category</label>
                    <input value={menuForm.subCategory} onChange={(e) => setMenuForm({ ...menuForm, subCategory: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input required value={menuForm.image} onChange={(e) => setMenuForm({ ...menuForm, image: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Specialty Description</label>
                  <textarea required rows="3" value={menuForm.specialty} onChange={(e) => setMenuForm({ ...menuForm, specialty: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Ingredients (comma separated)</label>
                  <input required value={menuForm.ingredients} onChange={(e) => setMenuForm({ ...menuForm, ingredients: e.target.value })} />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Preparation Time (min)</label>
                    <input type="number" required value={menuForm.preparationTime} onChange={(e) => setMenuForm({ ...menuForm, preparationTime: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Calories</label>
                    <input type="number" required value={menuForm.calories} onChange={(e) => setMenuForm({ ...menuForm, calories: e.target.value })} />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Origin</label>
                    <input required value={menuForm.origin} onChange={(e) => setMenuForm({ ...menuForm, origin: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Spice Level</label>
                    <select value={menuForm.spiceLevel} onChange={(e) => setMenuForm({ ...menuForm, spiceLevel: e.target.value })}>
                      <option>Mild</option>
                      <option>Medium</option>
                      <option>Hot</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Dietary Info (comma separated)</label>
                  <input
                    value={menuForm.dietaryInfo}
                    onChange={(e) => setMenuForm({ ...menuForm, dietaryInfo: e.target.value })}
                    placeholder="Vegetarian, Gluten Free"
                  />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input type="number" required value={menuForm.price} onChange={(e) => setMenuForm({ ...menuForm, price: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Page Order</label>
                    <input type="number" value={menuForm.pageOrder} onChange={(e) => setMenuForm({ ...menuForm, pageOrder: e.target.value })} />
                  </div>
                </div>
                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    style={{ width: 'auto' }}
                    checked={menuForm.isChefRecommended}
                    onChange={(e) => setMenuForm({ ...menuForm, isChefRecommended: e.target.checked })}
                  />
                  <label style={{ margin: 0 }}>Chef Recommended</label>
                </div>
                <button type="submit" className="btn btn-solid" style={{ width: '100%' }}>
                  <Plus size={14} /> {editingId ? 'Update Item' : 'Add Item'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ width: '100%', marginTop: '8px' }}
                    onClick={() => {
                      setEditingId(null);
                      setMenuForm(emptyMenuItem);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Menu Items ({menuItems.length})</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '800px', overflowY: 'auto' }}>
                {menuItems.map((item) => (
                  <div key={item._id} className="card" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '14px' }}>{item.name}</strong>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                        {item.category} · ₹{item.price}
                      </p>
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={() => editMenuItem(item)}>
                      <Edit size={14} />
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => deleteMenuItem(item._id)}>
                      <Trash2 size={14} color="var(--color-danger)" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESERVATIONS */}
        {tab === 'reservations' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {reservations.map((r) => (
              <div key={r._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <div>
                  <strong>{r.reservationId}</strong>
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                    {r.user?.fullName} ({r.user?.email}) · Table {r.table?.tableNumber} · {r.date} {r.time} · {r.guests} guests
                  </p>
                  <span className="badge badge-outline" style={{ marginTop: '6px' }}>{r.status}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-solid btn-sm" onClick={() => updateReservation(r._id, 'Confirmed')}>
                    Approve
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => updateReservation(r._id, 'Rejected')}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* COUPONS */}
        {tab === 'coupons' && (
          <div className="responsive-grid-2 ratio-1-1_4">
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Create Coupon</h3>
              <form onSubmit={submitCoupon}>
                <div className="form-group">
                  <label>Code</label>
                  <input required value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select value={couponForm.type} onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })}>
                    <option>Percentage</option>
                    <option>Flat</option>
                  </select>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Value</label>
                    <input type="number" required value={couponForm.value} onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Min Order Amount</label>
                    <input type="number" value={couponForm.minOrderAmount} onChange={(e) => setCouponForm({ ...couponForm, minOrderAmount: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="date" value={couponForm.expiryDate} onChange={(e) => setCouponForm({ ...couponForm, expiryDate: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-solid" style={{ width: '100%' }}>
                  <Plus size={14} /> Create Coupon
                </button>
              </form>
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Active Coupons</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {coupons.map((c) => (
                  <div key={c._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong className="gold-text">{c.code}</strong>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                        {c.type === 'Percentage' ? `${c.value}% off` : `₹${c.value} off`} · Min ₹{c.minOrderAmount}
                      </p>
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={() => deleteCoupon(c._id)}>
                      <Trash2 size={14} color="var(--color-danger)" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab === 'analytics' && (
          <div className="analytics-wrap">
            {/* KPI strip */}
            <div className="analytics-kpis">
              <div className="card kpi-card">
                <div className="kpi-icon"><IndianRupee size={18} /></div>
                <div>
                  <h3 className="gold-text">₹{(overview?.totalRevenue || 0).toFixed(0)}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className="card kpi-card">
                <div className="kpi-icon"><ShoppingBag size={18} /></div>
                <div>
                  <h3>{overview?.totalOrders || 0}</h3>
                  <p>Total Orders</p>
                </div>
              </div>
              <div className="card kpi-card">
                <div className="kpi-icon"><Receipt size={18} /></div>
                <div>
                  <h3>
                    ₹{overview?.totalOrders ? (overview.totalRevenue / overview.totalOrders).toFixed(0) : 0}
                  </h3>
                  <p>Avg. Order Value</p>
                </div>
              </div>
              <div className="card kpi-card">
                <div className="kpi-icon"><Armchair size={18} /></div>
                <div>
                  <h3>{overview?.occupiedTables || 0}/{overview?.totalTables || 0}</h3>
                  <p>Tables Occupied</p>
                </div>
              </div>
              <div className="card kpi-card">
                <div className="kpi-icon"><Clock3 size={18} /></div>
                <div>
                  <h3>{waitTime ? `${waitTime.estimatedWaitMinutes}m` : '—'}</h3>
                  <p>AI Predicted Wait Time</p>
                </div>
              </div>
            </div>

            {analyticsLoading ? (
              <div className="spinner" />
            ) : (
              <>
                {/* Revenue trend */}
                <div className="card chart-card">
                  <div className="chart-card-header">
                    <h3>Revenue Trend</h3>
                    <div className="range-toggle">
                      {['daily', 'weekly', 'monthly'].map((r) => (
                        <button
                          key={r}
                          className={`range-btn ${revenueRange === r ? 'active' : ''}`}
                          onClick={() => setRevenueRange(r)}
                        >
                          {r.charAt(0).toUpperCase() + r.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  {revenue.length === 0 ? (
                    <p className="chart-empty">No revenue data yet — place and pay for some orders to see trends.</p>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <ComposedChart data={revenue.map((r) => ({ ...r, label: formatRevenueLabel(r._id, revenueRange) }))}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                        <XAxis dataKey="label" stroke="var(--color-text-muted)" fontSize={12} />
                        <YAxis yAxisId="left" stroke="var(--color-gold)" fontSize={12} />
                        <YAxis yAxisId="right" orientation="right" stroke="var(--color-text-muted)" fontSize={12} />
                        <Tooltip content={<DarkTooltip />} />
                        <Legend />
                        <Area
                          yAxisId="left"
                          type="monotone"
                          dataKey="revenue"
                          name="Revenue (₹)"
                          fill="rgba(212,175,55,0.25)"
                          stroke="var(--color-gold)"
                          strokeWidth={2}
                        />
                        <Bar yAxisId="right" dataKey="orders" name="Orders" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={18} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}
                </div>

                <div className="responsive-grid-2 ratio-1-1">
                  {/* Top dishes */}
                  <div className="card chart-card">
                    <h3>Top Selling Dishes</h3>
                    {topDishes.length === 0 ? (
                      <p className="chart-empty">No order data yet.</p>
                    ) : (
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={topDishes} layout="vertical" margin={{ left: 40 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                          <XAxis type="number" stroke="var(--color-text-muted)" fontSize={12} />
                          <YAxis type="category" dataKey="name" stroke="var(--color-text-muted)" fontSize={11} width={110} />
                          <Tooltip content={<DarkTooltip />} />
                          <Bar dataKey="totalOrdered" name="Units Sold" radius={[0, 4, 4, 0]}>
                            {topDishes.map((_, i) => (
                              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>

                  {/* Order status breakdown */}
                  <div className="card chart-card">
                    <h3>Order Status Breakdown</h3>
                    {orderStatus.length === 0 ? (
                      <p className="chart-empty">No orders placed yet.</p>
                    ) : (
                      <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                          <Pie
                            data={orderStatus}
                            dataKey="count"
                            nameKey="_id"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label={({ _id, count }) => `${_id}: ${count}`}
                          >
                            {orderStatus.map((_, i) => (
                              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip content={<DarkTooltip />} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                <div className="responsive-grid-2 ratio-1-1">
                  {/* Category sales */}
                  <div className="card chart-card">
                    <h3>Revenue by Category</h3>
                    {categorySales.length === 0 ? (
                      <p className="chart-empty">No paid orders yet.</p>
                    ) : (
                      <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                          <Pie
                            data={categorySales}
                            dataKey="revenue"
                            nameKey="_id"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label={({ _id }) => _id}
                          >
                            {categorySales.map((_, i) => (
                              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip content={<DarkTooltip />} formatter={(v) => `₹${v}`} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>

                  {/* Peak hours */}
                  <div className="card chart-card">
                    <h3>Peak Reservation Hours</h3>
                    {peakHours.length === 0 ? (
                      <p className="chart-empty">No reservations yet.</p>
                    ) : (
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={peakHours}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                          <XAxis dataKey="_id" stroke="var(--color-text-muted)" fontSize={12} />
                          <YAxis stroke="var(--color-text-muted)" fontSize={12} allowDecimals={false} />
                          <Tooltip content={<DarkTooltip />} />
                          <Bar dataKey="count" name="Reservations" fill="var(--color-gold)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Table utilization */}
                <div className="card chart-card">
                  <h3>Table Utilization (Total Reservations)</h3>
                  {tableUtilization.length === 0 ? (
                    <p className="chart-empty">No table data yet.</p>
                  ) : (
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={[...tableUtilization].sort((a, b) => b.totalReservations - a.totalReservations).slice(0, 15)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                        <XAxis dataKey="tableNumber" stroke="var(--color-text-muted)" fontSize={12} />
                        <YAxis stroke="var(--color-text-muted)" fontSize={12} allowDecimals={false} />
                        <Tooltip content={<DarkTooltip />} />
                        <Bar dataKey="totalReservations" name="Reservations" fill="#7fbf7f" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <style>{ANALYTICS_STYLES}</style>
    </div>
  );
};

// Custom dark-themed tooltip for recharts
const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="chart-tooltip">
      {label && <p className="chart-tooltip-label">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill }}>
          {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
};

// Format the _id grouping object returned by /analytics/revenue into a readable label
const formatRevenueLabel = (id, range) => {
  if (!id) return '';
  if (range === 'monthly') return `${id.month}/${id.year}`;
  if (range === 'weekly') return `W${id.week}, ${id.year}`;
  return `${id.day}/${id.month}`;
};

const ANALYTICS_STYLES = `
.analytics-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.analytics-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}
.kpi-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
}
.kpi-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: rgba(212,175,55,0.1);
  border: 1px solid var(--color-border);
  color: var(--color-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.kpi-card h3 {
  font-family: var(--font-serif);
  font-size: 22px;
}
.kpi-card p {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.chart-card { padding: 20px; }
.chart-card h3 {
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--color-gold-light);
  margin-bottom: 14px;
  letter-spacing: 0.03em;
}
.chart-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 4px;
}
.chart-card-header h3 { margin-bottom: 0; }
.chart-empty {
  color: var(--color-text-muted);
  font-size: 14px;
  padding: 40px 0;
  text-align: center;
}

.range-toggle {
  display: flex;
  gap: 6px;
}
.range-btn {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 12px;
  padding: 5px 12px;
  border-radius: 20px;
  transition: all 0.2s;
}
.range-btn.active {
  border-color: var(--color-gold);
  color: var(--color-gold-light);
  background: rgba(212,175,55,0.1);
}

.chart-tooltip {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
}
.chart-tooltip-label {
  color: var(--color-text);
  font-weight: 600;
  margin-bottom: 4px;
}
`;

export default Admin;
