import { useEffect, useState } from 'react';
import { api } from '../api';
import ProductCard from '../components/ProductCard';

const LABELS = { acne: 'Acne', pigmentation: 'Pigmentation', cleanser: 'Cleanser', sunscreen: 'Sunscreen' };

export default function Shop() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { api('/products/categories').then(setCategories).catch(() => {}); }, []);

  // Re-fetch when a filter changes; search waits 300 ms after typing stops.
  useEffect(() => {
    const t = setTimeout(() => {
      const q = new URLSearchParams({ sort });
      if (category) q.set('category', category);
      if (search.trim()) q.set('search', search.trim());
      setLoading(true);
      api('/products?' + q)
        .then((d) => { setProducts(d); setError(''); })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [category, search, sort]);

  // Keep the public catalogue current when the owner edits products in another session.
  useEffect(() => {
    const refresh = () => {
      const q = new URLSearchParams({ sort });
      if (category) q.set('category', category);
      if (search.trim()) q.set('search', search.trim());
      api('/products?' + q).then(setProducts).catch(() => {});
      api('/products/categories').then(setCategories).catch(() => {});
    };
    const interval = window.setInterval(refresh, 20000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(interval); window.removeEventListener('focus', refresh); };
  }, [category, search, sort]);

  return (
    <div className="shop-page">
      <section className="hero">
        <div className="shop-hero-copy">
          <p className="shop-kicker">A LITTLE RITUAL, A LOT OF GLOW</p>
          <h1>Skincare, sorted by what your skin needs</h1>
          <p className="muted">Pick a concern, find a product that works on it.</p>
        </div>
      </section>

      <div className="filters">
        <div className="chips">
          <button className={!category ? 'chip active' : 'chip'} onClick={() => setCategory('')}>All</button>
          {categories.map((c) => (
            <button key={c.key} className={category === c.key ? 'chip active' : 'chip'} onClick={() => setCategory(c.key)}>
              {LABELS[c.key]} <span className="small">({c.count})</span>
            </button>
          ))}
        </div>
        <div className="tools">
          <input placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? <p className="muted">Loading products…</p> : products.length === 0 ? (
        <p className="muted">No products match. Try another category or clear the search.</p>
      ) : (
        <div className="grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
      )}
    </div>
  );
}
