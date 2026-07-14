import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [placed, setPlaced] = useState(null);
  const [form, setForm] = useState({
    delivery_name: user ? `${user.first_name} ${user.last_name}`.trim() || user.username : '',
    delivery_phone: '',
    delivery_address: '',
    delivery_city: '',
    delivery_date: '',
    special_instructions: '',
  });

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  if (!user) {
    return (
      <div className="page-enter" style={{ paddingTop: '90px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔐</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '0.75rem' }}>Please Login to Checkout</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>You need an account to place an order.</p>
          <Link to="/login" id="goto-login-btn" className="btn btn-primary">Login / Register</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0 && !placed) {
    return (
      <div className="page-enter" style={{ paddingTop: '90px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '0.75rem' }}>Your cart is empty</h2>
          <Link to="/menu" className="btn btn-primary">Browse Cakes</Link>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="page-enter" style={{ paddingTop: '90px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '3rem', maxWidth: 500 }}>
          <div style={{ fontSize: '6rem', marginBottom: '1rem', animation: 'bounce 0.5s ease' }}>🎉</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--brown-700)', marginBottom: '0.75rem' }}>Order Placed!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Thank you, <strong>{user.first_name || user.username}</strong>!</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Your order #{placed.id} has been received. We'll start preparing your cake right away!</p>
          <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-md)', padding: '1.25rem', marginBottom: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--brown-700)' }}>
              <span>Order Total</span>
              <span style={{ color: 'var(--rose-600)' }}>₹{parseFloat(placed.total_price).toLocaleString()}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/orders" id="view-orders-btn" className="btn btn-primary">View My Orders</Link>
            <Link to="/menu" className="btn btn-outline">Order More</Link>
          </div>
        </div>
        <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}`}</style>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        delivery_date: form.delivery_date || null,
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity, customization: i.customization || '' })),
      };
      const { data } = await api.post('/orders/', payload);
      clearCart();
      setPlaced(data);
    } catch (err) {
      showToast(err.response?.data?.detail || 'Failed to place order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ paddingTop: '90px', minHeight: '100vh', paddingBottom: '4rem', background: 'var(--cream)' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--brown-700)', padding: '2rem 0 1.5rem' }}>📦 Checkout</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
          {/* Form */}
          <form id="checkout-form" onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '1.5rem' }}>Delivery Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
              <div className="form-group">
                <label>Full Name *</label>
                <input id="delivery-name" type="text" className="form-input" value={form.delivery_name} onChange={set('delivery_name')} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input id="delivery-phone" type="tel" className="form-input" value={form.delivery_phone} onChange={set('delivery_phone')} placeholder="+91 98765 43210" required />
              </div>
            </div>
            <div className="form-group">
              <label>Delivery Address *</label>
              <textarea id="delivery-address" className="form-input" rows={2} value={form.delivery_address} onChange={set('delivery_address')} placeholder="Street, Building, Landmark..." required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
              <div className="form-group">
                <label>City *</label>
                <input id="delivery-city" type="text" className="form-input" value={form.delivery_city} onChange={set('delivery_city')} required />
              </div>
              <div className="form-group">
                <label>Preferred Delivery Date</label>
                <input id="delivery-date" type="date" className="form-input" value={form.delivery_date} onChange={set('delivery_date')} min={new Date().toISOString().split('T')[0]} />
              </div>
            </div>
            <div className="form-group">
              <label>Special Instructions</label>
              <textarea id="special-instructions" className="form-input" rows={2} value={form.special_instructions} onChange={set('special_instructions')} placeholder="Allergy info, delivery timing, etc." />
            </div>
            <button id="place-order-btn" type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem', padding: '0.9rem' }}>
              {loading ? '⏳ Placing Order...' : '🎂 Place Order'}
            </button>
          </form>

          {/* Order Summary */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '1.75rem', boxShadow: 'var(--shadow-md)', position: 'sticky', top: '90px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '1.25rem' }}>Your Order</h3>
            {items.map(({ product, quantity }) => (
              <div key={product.id} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--cream-dark)' }}>
                <img src={product.image_src || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100'} alt={product.name} style={{ width: 56, height: 56, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--brown-700)' }}>{product.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {quantity}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--rose-600)' }}>₹{(parseFloat(product.price) * quantity).toLocaleString()}</div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: 'var(--brown-700)', paddingTop: '0.5rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--rose-600)' }}>₹{total.toLocaleString()}</span>
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--cream)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              💳 Payment on delivery • 🚚 Free delivery above ₹2000
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 340px"] { grid-template-columns: 1fr !important; }
          form div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
