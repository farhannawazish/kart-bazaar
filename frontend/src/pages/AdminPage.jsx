import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { formatPrice } from '../data/mockData.js';

const blankProduct = { name: '', category: '', price: '', stock: '', description: '', imageUrl: '' };

function StatCard({ label, value, note, icon, change }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div>
      <strong className="stat-value">{value}</strong>
      <span className={`stat-note ${change === 'down' ? 'negative' : ''}`}>{note}</span>
    </article>
  );
}

export default function AdminPage({ products, setProducts, orders }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm] = useState(blankProduct);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState('');
  const activeView = searchParams.get('view') === 'orders' ? 'orders' : 'dashboard';
  const pendingCount = orders.filter((order) => order.status === 'Pending').length;
  const lowStock = products.filter((product) => product.stock < 5);

  function openForm(product = null) {
    setEditingId(product?.id || null);
    setForm(product ? { ...product, price: String(product.price), stock: String(product.stock) } : blankProduct);
    setFormError('');
    setShowForm(true);
  }

  function saveProduct(event) {
    event.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.name.trim() || !form.category.trim() || !Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      setFormError('Add a name, category, valid price, and whole-number stock amount.');
      return;
    }

    const updatedProduct = {
      ...form,
      id: editingId || `p-${Date.now()}`,
      name: form.name.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      price,
      stock,
      rating: form.rating || 4.8,
      imageUrl: form.imageUrl.trim() || 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
    };

    if (editingId) {
      setProducts(products.map((product) => product.id === editingId ? updatedProduct : product));
    } else {
      setProducts([updatedProduct, ...products]);
    }
    setShowForm(false);
    setForm(blankProduct);
    setEditingId(null);
  }

  function deleteProduct(productId) {
    if (window.confirm('Delete this product from the demo catalog?')) {
      setProducts(products.filter((product) => product.id !== productId));
    }
  }

  return (
    <div className="page-wrap admin-page">
      {/* Dashboard welcome panel and summary metrics follow the supplied theme. */}
      <section className="welcome-banner admin-welcome">
        <div><h1>👋 Good morning, Shashwat!</h1><p className="muted">Sunday, 22 March 2026</p></div>
        <button className="button button-primary" onClick={() => openForm()}>＋ Quick add product <span aria-hidden="true">→</span></button>
      </section>

      <section className="stats-grid">
        <StatCard label="TOTAL REVENUE" value="₹4,28,510" note="↑ +12.4% vs last 30 days" icon="＄" />
        <StatCard label="TOTAL ORDERS" value={orders.length + 1280} note="↑ +8.1% vs last 30 days" icon="▣" />
        <StatCard label="ACTIVE PRODUCTS" value={products.length} note="↓ 3.2% vs last 30 days" icon="▤" change="down" />
        <StatCard label="PENDING ORDERS" value={pendingCount + 22} note="→ requires attention" icon="◷" />
      </section>

      <section className="quick-actions">
        <p className="eyebrow">QUICK ACTIONS</p>
        <div className="action-buttons">
          <button className="button button-primary" onClick={() => openForm()}>＋ Add Product</button>
          <button className={`button button-outline${activeView === 'orders' ? ' selected' : ''}`} onClick={() => setSearchParams({ view: 'orders' })}>▤ Manage Orders</button>
          <button className="button button-outline" onClick={() => setSearchParams({ view: 'dashboard' })}>↻ Sync Suppliers</button>
          <button className="button button-outline" onClick={() => setSearchParams({ view: 'dashboard' })}>⌁ View Reports</button>
          <button className="button button-outline" onClick={() => setSearchParams({ view: 'dashboard' })}>◎ Customer Support</button>
        </div>
      </section>

      {activeView === 'orders' ? (
        <section className="panel" id="recent-orders">
          <div className="panel-heading"><div><p className="eyebrow">COMMERCE</p><h2>Customer orders</h2></div><span className="muted">{orders.length} recent orders</span></div>
          <div className="table-scroll"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>AMOUNT</th><th>DATE</th><th>STATUS</th></tr></thead>
            <tbody>{orders.map((order) => <tr key={order.id}><td>#{order.id}</td><td>{order.customer}</td><td>{order.items}</td><td>{formatPrice(order.amount)}</td><td>{order.date}</td><td><StatusBadge status={order.status} /></td></tr>)}</tbody>
          </table></div>
        </section>
      ) : (
        <div className="admin-panels">
          <section className="panel" id="recent-orders">
            <div className="panel-heading"><div><h2>Recent Orders</h2><p>Here’s what’s happening today.</p></div><button className="panel-link" onClick={() => setSearchParams({ view: 'orders' })}>View all</button></div>
            <div className="table-scroll"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
              <tbody>{orders.slice(0, 4).map((order) => <tr key={order.id}><td>#{order.id}</td><td>{order.customer}</td><td>{order.items}</td><td>{formatPrice(order.amount)}</td><td><StatusBadge status={order.status} /></td></tr>)}</tbody>
            </table></div>
          </section>
          <section className="panel" id="inventory">
            <div className="panel-heading"><div><h2>Inventory Alerts</h2><p>{lowStock.length ? `${lowStock.length} products need a look.` : 'Stock levels look healthy.'}</p></div><button className="panel-link" onClick={() => openForm()}>Manage</button></div>
            <div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>STOCK</th><th>LEVEL</th></tr></thead>
              <tbody>{(lowStock.length ? lowStock : products.slice(0, 4)).map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.category}</td><td>{product.stock} left</td><td><span className={`stock-badge ${product.stock < 5 ? 'stock-low' : 'stock-medium'}`}>{product.stock < 5 ? 'Low' : 'Healthy'}</span></td></tr>)}</tbody>
            </table></div>
          </section>
        </div>
      )}

      <section className="panel product-admin-panel" id="manage-products">
        <div className="panel-heading"><div><p className="eyebrow">CATALOG</p><h2>Manage products</h2></div><button className="button button-outline button-small" onClick={() => openForm()}>＋ Add product</button></div>
        <div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>ACTIONS</th></tr></thead>
          <tbody>{products.map((product) => <tr key={product.id}><td><div className="admin-product-cell"><img src={product.imageUrl} alt="" />{product.name}</div></td><td>{product.category}</td><td>{formatPrice(product.price)}</td><td>{product.stock}</td><td><div className="row-actions"><button onClick={() => openForm(product)}>Edit</button><button className="delete-action" onClick={() => deleteProduct(product.id)}>Delete</button></div></td></tr>)}</tbody>
        </table></div>
      </section>

      {/* A small inline dialog keeps adding and editing products easy to understand. */}
      {showForm && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false); }}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className="panel-heading"><div><p className="eyebrow">CATALOG</p><h2 id="product-form-title">{editingId ? 'Edit product' : 'Add a product'}</h2></div><button className="close-button" onClick={() => setShowForm(false)} aria-label="Close">×</button></div>
            <form className="product-form" onSubmit={saveProduct}>
              <label>Product name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
              <div className="form-two-columns">
                <label>Category<input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="Electronics" required /></label>
                <label>Price (₹)<input type="number" min="0" step="1" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required /></label>
              </div>
              <label>Stock quantity<input type="number" min="0" step="1" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} required /></label>
              <label>Image URL<input type="url" value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} placeholder="https://example.com/image.jpg" /></label>
              <label>Description<textarea rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
              {formError && <p className="form-error">{formError}</p>}
              <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setShowForm(false)}>Cancel</button><button className="button button-primary">{editingId ? 'Save changes' : 'Add product'}</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
