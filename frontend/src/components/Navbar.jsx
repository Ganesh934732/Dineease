import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setOpen(false)}
      style={{
        color: location.pathname === to ? 'var(--color-gold)' : 'var(--color-text)',
        fontSize: '14px',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        fontWeight: 500,
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(11,11,13,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '76px',
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '24px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: 'var(--color-gold)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <BookOpen size={22} /> DineEase
        </Link>

        <div
          className="desktop-nav"
          style={{ display: 'flex', alignItems: 'center', gap: '32px' }}
        >
          {navLink('/', 'Home')}
          {navLink('/menu', 'Menu')}
          {navLink('/reserve', 'Reserve')}
          {user && navLink('/dashboard', 'Dashboard')}
          {user?.role === 'admin' && navLink('/admin', 'Admin')}
          {user?.role === 'kitchen' && navLink('/kitchen', 'Kitchen')}
          {user?.role === 'waiter' && navLink('/waiter', 'Waiter')}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link to="/cart" style={{ position: 'relative', display: 'flex' }}>
            <ShoppingCart size={22} color="var(--color-gold-light)" />
            {totalItems > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -8,
                  right: -10,
                  background: 'var(--color-gold)',
                  color: '#1a1208',
                  borderRadius: '50%',
                  fontSize: '11px',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
                <User size={18} /> {user.fullName?.split(' ')[0]}
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="desktop-nav" style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-solid btn-sm">
                Sign Up
              </Link>
            </div>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            style={{ background: 'transparent', border: 'none', display: 'none' }}
          >
            {open ? <X color="var(--color-gold)" /> : <Menu color="var(--color-gold)" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          style={{
            background: 'var(--color-bg-elevated)',
            borderTop: '1px solid var(--color-border)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {navLink('/', 'Home')}
          {navLink('/menu', 'Menu')}
          {navLink('/reserve', 'Reserve')}
          {user && navLink('/dashboard', 'Dashboard')}
          {user?.role === 'admin' && navLink('/admin', 'Admin')}
          {user?.role === 'kitchen' && navLink('/kitchen', 'Kitchen')}
          {user?.role === 'waiter' && navLink('/waiter', 'Waiter')}
          {user ? (
            <button className="btn btn-ghost btn-sm" onClick={handleLogout} style={{ width: 'fit-content' }}>
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="btn btn-solid btn-sm" onClick={() => setOpen(false)}>
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; align-items: center; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
