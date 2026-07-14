import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function CartPage() {
  const { items, removeItem, updateQty, total, clearCart } = useCart();
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <div className="page-enter" style={{ paddingTop: '90px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🛒</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '0.75rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added any cakes yet!</p>
          <Link to="/menu" id="browse-cakes-btn" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>Browse Cakes 🎂</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ paddingTop: '90px', minHeight: '100vh', paddingBottom: '4rem', background: 'var(--cream)' }}>
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--brown-700)', padding: '2rem 0 1.5rem' }}>
          🛒 Your Cart
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {items.map(({ product, quantity, customization }) => (
              <div key={product.id} id={`cart-item-${product.id}`} style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '1.25rem', display: 'flex', gap: '1rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--brown-100)' }}>
                <img
                  src={product.image_src || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                  alt={product.name}
                  style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 'var(--radius-md)', flexShrink: 0 }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', color: 'var(--brown-700)' }}>{product.name}</h3>
                    <button id={`remove-${product.id}`} onClick={() => { removeItem(product.id); showToast('Item removed', 'error'); }} style={{ color: 'var(--text-muted)', fontSize: '1.2rem', padding: '0 0.25rem', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color='var(--rose-500)'} onMouseLeave={e => e.currentTarget.style.color='var(--text-muted)'}>×</button>
                  </div>
                  {customization && <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>✏️ {customization}</p>}
                  <div style={{ fontSize: '0.9rem', color: 'var(--rose-600)', fontWeight: 600 }}>₹{parseFloat(product.price).toLocaleString()}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid var(--brown-100)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', width: 'fit-content', marginTop: '0.25rem' }}>
                    <button id={`dec-${product.id}`} onClick={() => updateQty(product.id, quantity - 1)} style={{ padding: '0.3rem 0.75rem', fontWeight: 700, color: 'var(--rose-600)', background: 'var(--cream)', fontSize: '1rem' }}>−</button>
                    <span style={{ padding: '0.3rem 0.75rem', fontWeight: 700, borderLeft: '1.5px solid var(--brown-100)', borderRight: '1.5px solid var(--brown-100)' }}>{quantity}</span>
                    <button id={`inc-${product.id}`} onClick={() => updateQty(product.id, quantity + 1)} style={{ padding: '0.3rem 0.75rem', fontWeight: 700, color: 'var(--rose-600)', background: 'var(--cream)', fontSize: '1rem' }}>+</button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: 'var(--brown-700)', fontSize: '1.05rem', whiteSpace: 'nowrap' }}>
                  ₹{(parseFloat(product.price) * quantity).toLocaleString()}
                </div>
              </div>
            ))}

            <button id="clear-cart-btn" onClick={() => { clearCart(); showToast('Cart cleared', 'error'); }} style={{ color: 'var(--text-muted)', fontSize: '0.88rem', textDecoration: 'underline', textAlign: 'left', padding: '0.5rem 0' }}>
              🗑 Clear all items
            </button>
          </div>

          {/* Summary */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '1.75rem', boxShadow: 'var(--shadow-md)', border: '1px solid var(--brown-100)', position: 'sticky', top: '90px' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '1.25rem', fontSize: '1.3rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
              {items.map(({ product, quantity }) => (
                <div key={product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <span>{product.name} × {quantity}</span>
                  <span>₹{(parseFloat(product.price) * quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--brown-100)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.15rem', color: 'var(--brown-700)', marginBottom: '1.5rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--rose-600)' }}>₹{total.toLocaleString()}</span>
            </div>
            <Link to="/checkout" id="checkout-btn" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem' }}>
              Proceed to Checkout →
            </Link>
            <Link to="/menu" style={{ display: 'block', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1rem', textDecoration: 'underline' }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 340px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
