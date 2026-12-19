import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const EMPTY = { fullName: '', phone: '', address: '', city: '', postalCode: '' };
const FIELDS = [['fullName', 'Full name'], ['phone', 'Phone'], ['address', 'Address'], ['city', 'City'], ['postalCode', 'Postal code']];

export default function Cart() {
  const { items, setQty, remove, clear, total } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const [address, setAddress] = useState({ ...EMPTY, fullName: user ? `${user.firstName} ${user.lastName}` : '', phone: user?.mobile || '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (items.length === 0) return <p className="muted">Your cart is empty. <Link to="/">Browse products</Link></p>;

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api('/orders', { method: 'POST', body: { items: items.map(({ product, qty }) => ({ product, qty })), shippingAddress: address, paymentMethod: 'cod' } });
      clear();
      nav('/orders');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="cart">
      <h1>Your cart</h1>
      {items.map((i) => (
        <div className="cart-row" key={i.product}>
          <Link to={`/products/${i.product}`}>{i.name}</Link>
          <input type="number" min="1" max={i.stock} value={i.qty} onChange={(e) => setQty(i.product, Number(e.target.value) || 1)} />
          <span>{money(i.price * i.qty)}</span>
          <button className="link-btn" onClick={() => remove(i.product)}>Remove</button>
        </div>
      ))}
      <p className="total">Total: <strong>{money(total)}</strong></p>

      {user ? (
        <form onSubmit={placeOrder} className="stack">
          <h2>Delivery details</h2>
          {FIELDS.map(([key, label]) => (
            <label key={key}>{label}
              <input required value={address[key]} onChange={(e) => setAddress({ ...address, [key]: e.target.value })} />
            </label>
          ))}
          <fieldset className="payment-choice">
            <legend>Payment method</legend>
            <label><input type="radio" name="paymentMethod" value="cod" checked readOnly /> Cash on delivery <span className="muted">— pay when your order arrives</span></label>
          </fieldset>
          {error && <p className="error">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
        </form>
      ) : (
        <p><Link className="btn" to="/login" state={{ from: '/cart' }}>Sign in to check out</Link></p>
      )}
    </div>
  );
}
