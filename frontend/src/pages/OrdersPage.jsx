import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const STATUS_CONFIG = {
  pending:    { label: 'Pending',           color: '#92400e', bg: '#fef3c7', icon: '⏳' },
  confirmed:  { label: 'Confirmed',         color: '#1e40af', bg: '#dbeafe', icon: '✅' },
  preparing:  { label: 'Preparing',         color: '#5b21b6', bg: '#ede9fe', icon: '👩‍🍳' },
  ready:      { label: 'Ready for Pickup',  color: '#065f46', bg: '#d1fae5', icon: '📦' },
  delivered:  { label: 'Delivered',         color: '#166534', bg: '#dcfce7', icon: '🎉' },
  cancelled:  { label: 'Cancelled',         color: '#991b1b', bg: '#fee2e2', icon: '❌' },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get('/orders/')
      .then(r => setOrders(r.data))
      .catch(() => showToast('Could not load orders', 'error'))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="loading-center" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;

  return (
    <div className="page-enter" style={{ paddingTop: '90px', minHeight: '100vh', paddingBottom: '4rem', background: 'var(--cream)' }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--brown-700)', padding: '2rem 0 1.5rem' }}>
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>📭</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '0.75rem' }}>No orders yet</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your order history will appear here</p>
            <Link to="/menu" id="order-now-btn" className="btn btn-primary">Order Now 🎂</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {orders.map(order => {
              const sc = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
              return (
                <div key={order.id} id={`order-${order.id}`} style={{ background: '#fff', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--brown-100)' }}>
                  {/* Header */}
                  <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--cream-dark)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--brown-700)', fontSize: '1rem' }}>Order #{order.id}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ background: sc.bg, color: sc.color, padding: '0.35rem 0.9rem', borderRadius: '99px', fontSize: '0.82rem', fontWeight: 700 }}>
                        {sc.icon} {sc.label}
                      </span>
                      <div style={{ fontWeight: 700, color: 'var(--rose-600)', fontSize: '1.05rem' }}>
                        ₹{parseFloat(order.total_price).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div style={{ padding: '1rem 1.5rem' }}>
                    {order.items.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px dashed var(--cream-dark)' }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--brown-700)' }}>{item.product_name}</div>
                          {item.customization && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>✏️ {item.customization}</div>}
                        </div>
                        <div style={{ textAlign: 'right', fontSize: '0.88rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>×{item.quantity}</span>
                          <span style={{ color: 'var(--rose-600)', fontWeight: 600, marginLeft: '0.75rem' }}>₹{parseFloat(item.subtotal).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div style={{ padding: '1rem 1.5rem', background: 'var(--cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span>📍 {order.delivery_city} • {order.delivery_name}</span>
                    {order.delivery_date && <span>📅 Delivery: {new Date(order.delivery_date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
