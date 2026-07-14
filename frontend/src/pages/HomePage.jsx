import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import CakeCard from '../components/CakeCard';

const testimonials = [
  { name: 'Priya Sharma', text: 'The wedding cake was absolutely stunning! Everyone was talking about it.', rating: 5, avatar: '👩' },
  { name: 'Rahul Mehta', text: 'Ordered a birthday cake for my daughter — she was in tears of joy!', rating: 5, avatar: '👨' },
  { name: 'Anita Patel', text: 'The red velvet was divine. Moist, rich, and beautifully decorated.', rating: 5, avatar: '👩‍🦱' },
];

function Stars({ n }) {
  return <span style={{ color: 'var(--amber-400)', fontSize: '1rem' }}>{'★'.repeat(n)}</span>;
}

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products/?featured=true'),
      api.get('/categories/'),
    ]).then(([p, c]) => {
      setFeatured(p.data.results || p.data);
      setCategories(c.data);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      {/* ─── Hero ─── */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fff1f2 0%, #fdf8f3 40%, #fffbeb 100%)',
        display: 'flex', alignItems: 'center',
        padding: '100px 0 60px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,63,94,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '-8%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--rose-100)', color: 'var(--rose-700)', padding: '0.4rem 1rem', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
              🎉 Freshly Baked with Love
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', color: 'var(--brown-700)', lineHeight: 1.15, marginBottom: '1.25rem' }}>
              Every Bite is a<br />
              <em style={{ color: 'var(--rose-500)', fontStyle: 'italic' }}>Sweet Memory</em>
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 480 }}>
              Handcrafted cakes for every occasion — birthdays, weddings, and everything in between. Made with the finest ingredients, delivered with joy.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/menu" id="hero-order-btn" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                🎂 Order Now
              </Link>
              <Link to="/menu" id="hero-explore-btn" className="btn btn-outline" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
                Explore Menu
              </Link>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem' }}>
              {[['500+', 'Happy Customers'], ['50+', 'Cake Designs'], ['5★', 'Avg Rating']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: 'var(--rose-600)' }}>{n}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 420, height: 420, borderRadius: '50%', background: 'linear-gradient(135deg, var(--rose-100), var(--amber-100))', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite', boxShadow: '0 30px 80px rgba(244,63,94,0.2)' }}>
              <span style={{ fontSize: '12rem', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}>🎂</span>
            </div>
          </div>
        </div>
        <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }`}</style>
      </section>

      {/* ─── Categories ─── */}
      <section style={{ padding: '5rem 0', background: '#fff' }}>
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">From birthdays to weddings, we have the perfect cake for every moment</p>
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
              {categories.map(cat => (
                <Link key={cat.id} to={`/menu?category=${cat.slug}`} id={`cat-${cat.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ textAlign: 'center', padding: '2rem 1rem', background: 'var(--cream)', borderRadius: 'var(--radius-lg)', border: '2px solid transparent', transition: 'all 0.25s', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rose-300)'; e.currentTarget.style.background = 'var(--rose-50)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.background = 'var(--cream)'; e.currentTarget.style.transform = 'none'; }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{cat.icon}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: 'var(--brown-700)', fontSize: '0.95rem' }}>{cat.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{cat.product_count} items</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Featured Cakes ─── */}
      <section style={{ padding: '5rem 0', background: 'var(--cream)' }}>
        <div className="container">
          <h2 className="section-title">✨ Featured Cakes</h2>
          <p className="section-subtitle">Our most-loved creations, chosen by our customers</p>
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {featured.slice(0, 4).map(p => <CakeCard key={p.id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/menu" id="view-all-btn" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2.5rem' }}>View All Cakes →</Link>
          </div>
        </div>
      </section>

      {/* ─── Why Us ─── */}
      <section style={{ padding: '5rem 0', background: '#fff' }}>
        <div className="container">
          <h2 className="section-title">Why Choose Happy Times?</h2>
          <p className="section-subtitle">We pour our heart into every single creation</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
            {[
              { icon: '🌿', title: 'Fresh Ingredients', desc: 'We source the finest, freshest ingredients daily for the best taste.' },
              { icon: '👩‍🍳', title: 'Expert Bakers', desc: 'Our pastry chefs have decades of experience in cake artistry.' },
              { icon: '🎨', title: 'Custom Designs', desc: 'Every cake is uniquely crafted to match your vision and theme.' },
              { icon: '🚚', title: 'Timely Delivery', desc: 'We ensure your cake arrives fresh and perfectly timed.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ textAlign: 'center', padding: '2rem 1.5rem', borderRadius: 'var(--radius-lg)', background: 'var(--cream)', border: '1px solid var(--brown-100)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'var(--brown-700)', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section style={{ padding: '5rem 0', background: 'linear-gradient(135deg, var(--rose-50), var(--amber-50))' }}>
        <div className="container">
          <h2 className="section-title">💬 What Our Customers Say</h2>
          <p className="section-subtitle">Real stories from our happy cake lovers</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-md)', border: '1px solid rgba(255,255,255,0.8)' }}>
                <Stars n={t.rating} />
                <p style={{ margin: '1rem 0', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '2rem' }}>{t.avatar}</span>
                  <div style={{ fontWeight: 600, color: 'var(--brown-700)' }}>{t.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ padding: '5rem 0', background: 'linear-gradient(135deg, var(--rose-600), var(--rose-700))', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#fff', marginBottom: '1rem' }}>
            Ready to Make Someone's Day Special?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Order your dream cake today and let us bring smiles to your celebration.
          </p>
          <Link to="/menu" id="cta-order-btn" className="btn" style={{ background: '#fff', color: 'var(--rose-600)', fontSize: '1.05rem', padding: '0.95rem 2.5rem', boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}>
            🎂 Order Your Cake Now
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > .container > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
