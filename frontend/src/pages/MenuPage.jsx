import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import CakeCard from '../components/CakeCard';

export default function MenuPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [ordering, setOrdering] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';

  useEffect(() => {
    api.get('/categories/').then(r => setCategories(r.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory) params.set('category', activeCategory);
    if (search) params.set('search', search);
    if (ordering) params.set('ordering', ordering);
    api.get(`/products/?${params.toString()}`)
      .then(r => setProducts(r.data.results || r.data))
      .finally(() => setLoading(false));
  }, [activeCategory, search, ordering]);

  const setCategory = (slug) => {
    if (slug) setSearchParams({ category: slug });
    else setSearchParams({});
  };

  return (
    <div className="page-enter" style={{ paddingTop: '90px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--rose-50), var(--amber-50))', padding: '3rem 0 2rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="section-title" style={{ textAlign: 'center' }}>🎂 Our Cake Menu</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>Explore our full collection of handcrafted cakes</p>
        </div>
      </div>

      <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
        {/* Filters Row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', flex: 1 }}>
            <button id="filter-all" onClick={() => setCategory('')} className="btn" style={{ padding: '0.5rem 1.25rem', fontSize: '0.88rem', background: !activeCategory ? 'var(--rose-500)' : 'var(--cream-dark)', color: !activeCategory ? '#fff' : 'var(--text-secondary)', borderRadius: '99px' }}>
              All Cakes
            </button>
            {categories.map(cat => (
              <button key={cat.id} id={`filter-${cat.slug}`} onClick={() => setCategory(cat.slug)} className="btn" style={{ padding: '0.5rem 1.25rem', fontSize: '0.88rem', background: activeCategory === cat.slug ? 'var(--rose-500)' : 'var(--cream-dark)', color: activeCategory === cat.slug ? '#fff' : 'var(--text-secondary)', borderRadius: '99px' }}>
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Sort */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <input
            id="search-input"
            type="text"
            placeholder="🔍 Search cakes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="form-input"
            style={{ flex: 1, minWidth: 200 }}
          />
          <select id="sort-select" value={ordering} onChange={e => setOrdering(e.target.value)} className="form-input" style={{ minWidth: 180 }}>
            <option value="">Sort: Newest First</option>
            <option value="price">Price: Low → High</option>
            <option value="-price">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
        </div>

        {/* Results */}
        {loading ? (
          <div className="loading-center"><div className="spinner" /><span>Loading cakes...</span></div>
        ) : products.length === 0 ? (
          <div className="loading-center" style={{ flexDirection: 'column', gap: '1rem' }}>
            <span style={{ fontSize: '4rem' }}>🍰</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brown-700)' }}>No cakes found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try a different search or category</p>
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{products.length} cake{products.length !== 1 ? 's' : ''} found</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {products.map(p => <CakeCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
