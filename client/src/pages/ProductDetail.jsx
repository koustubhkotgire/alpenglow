import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { api, money } from '../api';
import { useCart } from '../context/CartContext';
import { productImage } from '../productImages';

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    const refresh = () => api('/products/' + id).then(setProduct).catch((e) => setError(e.message));
    refresh();
    const interval = window.setInterval(refresh, 20000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(interval); window.removeEventListener('focus', refresh); };
  }, [id]);

  if (error) return <p className="error">{error} <Link to="/">Back to shop</Link></p>;
  if (!product) return <p className="muted">Loading…</p>;

  const soldOut = product.stock < 1;
  return (
    <div className="detail">
      <div className={`thumb big tone-${product.category}`}>
        <img src={productImage(product)} alt={product.name} />
      </div>
      <div>
        <p className="muted small">{product.brand} · {product.size}</p>
        <h1>{product.name}</h1>
        <p className="price">{money(product.price)}</p>
        <p>{product.description}</p>
        {product.keyIngredients?.length > 0 && <p><strong>Key ingredients:</strong> {product.keyIngredients.join(', ')}</p>}
        <p className="muted small">{soldOut ? 'Out of stock' : `${product.stock} in stock`}</p>
        {!soldOut && (
          <div className="row">
            <input type="number" min="1" max={product.stock} value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value) || 1)))} />
            <button className="btn" onClick={() => { add(product, qty); nav('/cart'); }}>Add to cart</button>
          </div>
        )}
      </div>
    </div>
  );
}
