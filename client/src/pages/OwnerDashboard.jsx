import { useCallback, useEffect, useState } from 'react';
import { api, money } from '../api';
import { chooseProductImage } from '../productImages';

const emptyProduct = { name: '', brand: 'Alpenglow', description: '', price: '', category: 'cleanser', image: '', keyIngredients: '', size: '', stock: 0 };
const categories = ['acne', 'pigmentation', 'cleanser', 'sunscreen'];

export default function OwnerDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState('');
  const [section, setSection] = useState('products');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [nextProducts, nextOrders, nextUsers] = await Promise.all([
        api('/products'), api('/admin/orders'), api('/admin/users'),
      ]);
      setProducts(nextProducts);
      setOrders(nextOrders);
      setUsers(nextUsers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const resetForm = () => { setForm(emptyProduct); setEditingId(''); };
  const saveProduct = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      keyIngredients: form.keyIngredients.split(',').map((item) => item.trim()).filter(Boolean),
    };
    if (!payload.image) {
      const usedImages = products.filter((product) => product._id !== editingId).map((product) => product.image).filter(Boolean);
      payload.image = chooseProductImage(payload.name, payload.category, usedImages);
    }
    try {
      await api(editingId ? `/products/${editingId}` : '/products', { method: editingId ? 'PUT' : 'POST', body: payload });
      setNotice(editingId ? 'Product changes saved.' : 'Product added to the shop.');
      resetForm();
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name, brand: product.brand || 'Alpenglow', description: product.description,
      price: product.price, category: product.category, image: product.image || '',
      keyIngredients: (product.keyIngredients || []).join(', '), size: product.size || '', stock: product.stock,
    });
    setSection('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Remove “${product.name}” from the shop?`)) return;
    setError('');
    setNotice('');
    try {
      await api(`/products/${product._id}`, { method: 'DELETE' });
      setNotice('Product removed from the shop.');
      await refresh();
    } catch (err) { setError(err.message); }
  };

  const updateOrder = async (orderId, changes) => {
    setError('');
    try {
      const updated = await api(`/admin/orders/${orderId}`, { method: 'PATCH', body: changes });
      setOrders((current) => current.map((order) => order._id === orderId ? updated : order));
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="owner-dashboard">
      <header className="owner-heading">
        <div><p className="eyebrow">ALPENGLOW · STORE MANAGEMENT</p><h1>Owner dashboard</h1><p className="muted">Manage your catalogue, orders, and customer list.</p></div>
        <button className="btn-sm" onClick={refresh} disabled={loading}>Refresh data</button>
      </header>
      <div className="owner-stats">
        <div className="owner-stat"><span>Products</span><strong>{products.length}</strong></div>
        <div className="owner-stat"><span>Orders</span><strong>{orders.length}</strong></div>
        <div className="owner-stat"><span>Customers</span><strong>{users.length}</strong></div>
      </div>
      <nav className="owner-tabs" aria-label="Owner dashboard sections">
        {[['products', 'Products'], ['orders', 'Orders'], ['users', 'Customers']].map(([key, label]) => (
          <button key={key} className={section === key ? 'owner-tab active' : 'owner-tab'} onClick={() => setSection(key)}>{label}</button>
        ))}
      </nav>
      {error && <p className="error owner-message" role="alert">{error}</p>}
      {notice && <p className="success owner-message" role="status">{notice}</p>}
      {loading ? <p className="muted">Loading store data…</p> : (
        <>
          {section === 'products' && <section>
            <div className="owner-section-heading"><h2>{editingId ? 'Edit product' : 'Add a product'}</h2></div>
            <form className="product-form" onSubmit={saveProduct}>
              <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label>Brand<input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} /></label>
              <label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
              <label>Price (₹)<input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
              <label>Stock<input type="number" min="0" step="1" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
              <label>Size<input value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} /></label>
              <label className="form-wide">Image URL<input type="url" placeholder="https://…" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
              <label className="form-wide">Description<textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
              <label className="form-wide">Key ingredients <span className="muted">(comma-separated)</span><input value={form.keyIngredients} onChange={(e) => setForm({ ...form, keyIngredients: e.target.value })} /></label>
              <div className="form-actions"><button className="btn" disabled={busy}>{busy ? 'Saving…' : editingId ? 'Save changes' : 'Add product'}</button>{editingId && <button type="button" className="btn-quiet" onClick={resetForm}>Cancel edit</button>}</div>
            </form>
            <h2 className="owner-list-title">Shop products</h2>
            {products.length === 0 ? <p className="muted">No products have been added.</p> : <div className="table-wrap"><table className="owner-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>
              {products.map((product) => <tr key={product._id}><td><strong>{product.name}</strong><small>{product.brand}</small></td><td>{product.category}</td><td>{money(product.price)}</td><td>{product.stock}</td><td><div className="table-actions"><button className="btn-sm" onClick={() => editProduct(product)}>Edit</button><button className="btn-sm danger-btn" onClick={() => deleteProduct(product)}>Delete</button></div></td></tr>)}
            </tbody></table></div>}
          </section>}
          {section === 'orders' && <section><h2>Customer orders</h2>{orders.length === 0 ? <p className="muted">No orders yet.</p> : orders.map((order) => <article className="owner-order" key={order._id}>
            <div className="owner-order-top"><div><strong>Order {order._id.slice(-8).toUpperCase()}</strong><p className="muted small">{new Date(order.createdAt).toLocaleString('en-IN')} · {order.user ? `${order.user.firstName} ${order.user.lastName} · ${order.user.mobile}` : 'Customer unavailable'}</p></div><strong>{money(order.total)}</strong></div>
            <ul>{order.items.map((item, index) => <li key={`${item.product}-${index}`}>{item.qty} × {item.name}</li>)}</ul>
            <p className="small"><strong>Deliver to:</strong> {order.shippingAddress.fullName}, {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}</p>
            <div className="order-controls"><label>Status<select value={order.status} onChange={(e) => updateOrder(order._id, { status: e.target.value })}>{['placed', 'shipped', 'delivered', 'cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}</select></label><span className="cod-label">Cash on delivery</span><label>Payment<select value={order.paymentStatus || 'pending'} onChange={(e) => updateOrder(order._id, { paymentStatus: e.target.value })}><option value="pending">Pending</option><option value="paid">Paid</option></select></label></div>
          </article>)}</section>}
          {section === 'users' && <section><h2>Customers</h2>{users.length === 0 ? <p className="muted">No registered customers yet.</p> : <div className="table-wrap"><table className="owner-table"><thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Joined</th></tr></thead><tbody>{users.map((customer) => <tr key={customer._id}><td>{customer.firstName} {customer.lastName}</td><td>{customer.email}</td><td>{customer.mobile}</td><td>{new Date(customer.createdAt).toLocaleDateString('en-IN')}</td></tr>)}</tbody></table></div>}</section>}
        </>
      )}
    </div>
  );
}
