import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Stars({ rating, interactive, onSelect }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map(n => (
        <span key={n}
          style={{ fontSize: interactive ? '1.6rem' : '1rem', color: n <= (hover || rating) ? 'var(--amber-400)' : '#ddd', cursor: interactive ? 'pointer' : 'default', transition: 'color 0.15s' }}
          onMouseEnter={() => interactive && setHover(n)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onSelect(n)}
        >★</span>
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [customization, setCustomization] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addItem } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${slug}/`)
      .then(r => setProduct(r.data))
      .catch(() => showToast('Product not found', 'error'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = () => {
    addItem(product, qty, customization);
    showToast(`${product.name} added to cart! 🎂`);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!reviewRating) { showToast('Please select a rating', 'error'); return; }
    setSubmitting(true);
    try {
      await api.post(`/products/${slug}/reviews/`, { rating: reviewRating, comment: reviewComment });
      showToast('Review submitted! Thank you 🎉');
      setReviewRating(0); setReviewComment('');
      const r = await api.get(`/products/${slug}/`);
      setProduct(r.data);
    } catch (err) {
      showToast(err.response?.data?.detail || 'Could not submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading-center" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;
  if (!product) return <div className="loading-center" style={{ minHeight: '100vh' }}>Product not found.</div>;

  return (
    <div className="page-enter" style={{ paddingTop: '90px', minHeight: '100vh', paddingBottom: '4rem' }}>
      <div className="container" style={{ maxWidth: 1100 }}>
        {/* Breadcrumb */}
        <div style={{ padding: '1.5rem 0', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--rose-500)' }}>Home</Link> /
          <Link to="/menu" style={{ color: 'var(--rose-500)' }}>Menu</Link> /
          <span>{product.name}</span>
        </div>

        {/* Product Main */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          {/* Image */}
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
            <img src={product.image_src || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800'} alt={product.name} style={{ width: '100%', height: 480, objectFit: 'cover' }} />
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {product.category_name && <span className="badge badge-rose">{product.category_name}</span>}
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: 'var(--brown-700)', lineHeight: 1.2 }}>{product.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Stars rating={product.avg_rating} />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {product.avg_rating > 0 ? `${product.avg_rating}★` : 'No reviews yet'}
                {product.review_count > 0 && ` (${product.review_count})`}
              </span>
            </div>

            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--rose-600)' }}>₹{parseFloat(product.price).toLocaleString()}</div>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{product.description}</p>

            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span>🍰 Serves: <strong style={{ color: 'var(--brown-700)' }}>{product.serves}</strong></span>
              <span>⏰ Ready in: <strong style={{ color: 'var(--brown-700)' }}>{product.prep_time}</strong></span>
            </div>

            {product.ingredients && (
              <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem' }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--brown-700)' }}>🌿 Ingredients:</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{product.ingredients}</p>
              </div>
            )}

            {/* Customization */}
            <div className="form-group" style={{ margin: 0 }}>
              <label>✏️ Customization (optional)</label>
              <textarea id="customization-input" className="form-input" rows={2} placeholder="e.g. 'Happy Birthday Priya!', special dietary needs..." value={customization} onChange={e => setCustomization(e.target.value)} />
            </div>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--brown-700)' }}>Qty:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '2px solid var(--brown-100)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                <button id="qty-minus" onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '0.5rem 1rem', fontSize: '1.2rem', fontWeight: 700, color: 'var(--rose-600)', background: 'var(--cream)', transition: 'background 0.2s' }}>−</button>
                <span style={{ padding: '0.5rem 1.25rem', fontWeight: 700, fontSize: '1.1rem', borderLeft: '2px solid var(--brown-100)', borderRight: '2px solid var(--brown-100)' }}>{qty}</span>
                <button id="qty-plus" onClick={() => setQty(q => q + 1)} style={{ padding: '0.5rem 1rem', fontSize: '1.2rem', fontWeight: 700, color: 'var(--rose-600)', background: 'var(--cream)', transition: 'background 0.2s' }}>+</button>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total: <strong style={{ color: 'var(--rose-600)' }}>₹{(parseFloat(product.price) * qty).toLocaleString()}</strong></span>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button id="add-to-cart-detail-btn" onClick={handleAddToCart} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: '1rem' }}>
                🛒 Add to Cart
              </button>
              <Link to="/cart" className="btn btn-outline" style={{ padding: '0.75rem 1.25rem' }}>View Cart →</Link>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div style={{ marginTop: '4rem' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--brown-700)', marginBottom: '2rem' }}>
            💬 Customer Reviews ({product.review_count})
          </h2>

          {/* Write Review */}
          {user ? (
            <form onSubmit={handleReview} style={{ background: 'var(--cream)', borderRadius: 'var(--radius-lg)', padding: '2rem', marginBottom: '2rem', border: '1px solid var(--brown-100)' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)', marginBottom: '1rem' }}>Write a Review</h3>
              <div className="form-group">
                <label>Your Rating</label>
                <Stars rating={reviewRating} interactive onSelect={setReviewRating} />
              </div>
              <div className="form-group">
                <label>Your Review</label>
                <textarea id="review-comment" className="form-input" rows={3} value={reviewComment} onChange={e => setReviewComment(e.target.value)} placeholder="Share your experience..." required />
              </div>
              <button id="submit-review-btn" type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : '✍️ Submit Review'}
              </button>
            </form>
          ) : (
            <div style={{ background: 'var(--rose-50)', borderRadius: 'var(--radius-md)', padding: '1.5rem', marginBottom: '2rem', textAlign: 'center', border: '1px solid var(--rose-200)' }}>
              <Link to="/login" style={{ color: 'var(--rose-600)', fontWeight: 700 }}>Login</Link>
              <span style={{ color: 'var(--text-secondary)' }}> to write a review</span>
            </div>
          )}

          {/* Review List */}
          {product.reviews?.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No reviews yet. Be the first!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {product.reviews?.map(r => (
                <div key={r.id} style={{ background: '#fff', borderRadius: 'var(--radius-md)', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--brown-100)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--rose-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--rose-600)' }}>
                      {r.user_name[0].toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--brown-700)', fontSize: '0.95rem' }}>{r.user_name}</div>
                      <Stars rating={r.rating} />
                    </div>
                    <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.92rem' }}>{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
