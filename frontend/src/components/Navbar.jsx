import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? 'var(--rose-600)' : 'var(--text-secondary)',
    fontWeight: isActive ? '700' : '500',
    fontSize: '0.92rem',
    padding: '0.3rem 0',
    borderBottom: isActive ? '2px solid var(--rose-500)' : '2px solid transparent',
    transition: 'all 0.2s',
  });

  return (
    <nav id="navbar" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(253,248,243,0.95)' : 'rgba(253,248,243,0.7)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid var(--brown-100)' : '1px solid transparent',
      boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
      transition: 'all 0.3s',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <span style={{ fontSize: '2rem' }}>🎂</span>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--brown-700)', lineHeight: 1 }}>Happy Times</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Cake Shop</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <NavLink to="/" end style={navLinkStyle}>Home</NavLink>
          <NavLink to="/menu" style={navLinkStyle}>Our Cakes</NavLink>
          {user && <NavLink to="/orders" style={navLinkStyle}>My Orders</NavLink>}
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Cart */}
          <Link to="/cart" id="cart-btn" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--rose-50)', transition: 'background 0.2s' }}>
            <span style={{ fontSize: '1.3rem' }}>🛒</span>
            {count > 0 && (
              <span style={{ position: 'absolute', top: 4, right: 4, background: 'var(--rose-500)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, borderRadius: '99px', minWidth: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Hi, {user.first_name || user.username}!</span>
              <button id="logout-btn" onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Logout</button>
            </div>
          ) : (
            <Link to="/login" id="login-btn" className="btn btn-primary" style={{ padding: '0.55rem 1.25rem', fontSize: '0.88rem' }}>Login</Link>
          )}

          {/* Mobile hamburger */}
          <button id="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', flexDirection: 'column', gap: 5, padding: '0.5rem', borderRadius: 8, background: 'var(--cream-dark)' }} className="hamburger">
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--brown-700)', borderRadius: 2, transition: 'all 0.2s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--brown-700)', borderRadius: 2, opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--brown-700)', borderRadius: 2, transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none', transition: 'all 0.2s' }} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(253,248,243,0.98)', borderTop: '1px solid var(--brown-100)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="mobile-menu">
          <NavLink to="/" end onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>🏠 Home</NavLink>
          <NavLink to="/menu" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>🎂 Our Cakes</NavLink>
          {user && <NavLink to="/orders" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>📦 My Orders</NavLink>}
          {!user && <NavLink to="/login" onClick={() => setMenuOpen(false)} style={{ color: 'var(--rose-600)', fontWeight: 700 }}>🔑 Login</NavLink>}
          {user && <button onClick={handleLogout} style={{ textAlign: 'left', color: 'var(--rose-600)', fontWeight: 600 }}>🚪 Logout</button>}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          #login-btn { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
