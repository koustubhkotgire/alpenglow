import { useEffect, useState } from 'react';
import { api, money } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api('/orders/mine').then(setOrders).catch((e) => setError(e.message)); }, []);

  if (error) return <p className="error">{error}</p>;
  if (!orders) return <p className="muted">Loading…</p>;
  if (orders.length === 0) return <p className="muted">You haven't placed any orders yet.</p>;

  return (
    <div>
      <h1>Your orders</h1>
      {orders.map((o) => (
        <div className="order" key={o._id}>
          <div className="row between">
            <strong>{new Date(o.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</strong>
            <span className="pill">{o.status}</span>
          </div>
          <ul>{o.items.map((i) => <li key={i.product}>{i.qty} × {i.name}</li>)}</ul>
          <p className="small">Payment: Cash on delivery · {o.paymentStatus || 'pending'}</p>
          <strong>{money(o.total)}</strong>
        </div>
      ))}
    </div>
  );
}
