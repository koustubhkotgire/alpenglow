import { Link } from 'react-router-dom';
import { money } from '../api';
import { useCart } from '../context/CartContext';
import { productImage } from '../productImages';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const soldOut = product.stock < 1;
  return (
    <article className="card">
      <Link to={`/products/${product._id}`}>
        <div className={`thumb tone-${product.category}`}>
          <img src={productImage(product)} alt={product.name} loading="lazy" />
        </div>
        <h3>{product.name}</h3>
      </Link>
      <p className="muted small">{product.size}</p>
      <div className="card-foot">
        <strong>{money(product.price)}</strong>
        <button className="btn-sm" disabled={soldOut} onClick={() => add(product)}>
          {soldOut ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
