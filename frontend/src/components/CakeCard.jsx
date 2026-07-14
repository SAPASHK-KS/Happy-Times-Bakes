import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(n => (
        <span key={n} style={{ color: n <= Math.round(rating) ? 'var(--amber-400)' : '#ddd' }}>★</span>
      ))}
    </div>
  );
}

export default function CakeCard({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product);
    showToast(`${product.name} added to cart! 🎂`);
  };

  return (
    <Link to={`/product/${product.slug}`} id={`cake-card-${product.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Featured badge */}
        {product.is_featured && (
          <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 1 }}>
            <span className="badge badge-rose">⭐ Featured</span>
          </div>
        )}

        {/* Image */}
        <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
          <img
            src={product.image_src || `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600`}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 50%)' }} />
        </div>

        {/* Content */}
        <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'var(--brown-700)', lineHeight: 1.3 }}>{product.name}</h3>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--rose-600)', whiteSpace: 'nowrap' }}>₹{parseFloat(product.price).toLocaleString()}</div>
          </div>

          {product.category_name && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{product.category_name}</span>
          )}

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <Stars rating={product.avg_rating} />
            <span>{product.avg_rating > 0 ? `${product.avg_rating}` : 'New'}</span>
            {product.review_count > 0 && <span>({product.review_count} reviews)</span>}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            <span>🍰 {product.serves}</span>
            <span>⏰ {product.prep_time}</span>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAdd}
            className="btn btn-primary"
            style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
