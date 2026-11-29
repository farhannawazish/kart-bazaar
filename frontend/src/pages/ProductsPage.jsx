import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductsPage({ products, loading, error, onSearch, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All categories');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const categories = ['All categories', ...new Set(products.map((product) => product.category))];

  function applyFilters(event) {
    event.preventDefault();
    onSearch({
      search,
      category: category === 'All categories' ? '' : category,
      minPrice,
      maxPrice,
    });
  }

  return (
    <div className="page-wrap">
      <section className="welcome-banner shop-banner">
        <div>
          <p className="eyebrow">THE COPPER EDIT</p>
          <h1>Good things, thoughtfully chosen.</h1>
          <p className="muted">Everyday essentials to make your day a little better.</p>
        </div>
        <span className="banner-art" aria-hidden="true">✦</span>
      </section>

      <section className="section-heading">
        <div><p className="eyebrow">SHOP COLLECTION</p><h2>Find your next favourite</h2></div>
        <span className="muted">{products.length} products</span>
      </section>

      {/* Filter values are sent to the products endpoint when the form is applied. */}
      <form className="filter-bar" aria-label="Product filters" onSubmit={applyFilters}>
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Min price" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} /></label>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Max price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></label>
        <button className="button button-primary button-small" disabled={loading}>{loading ? 'Loading…' : 'Apply'}</button>
      </form>

      {error && <div className="api-error" role="alert"><span>{error}</span><button className="panel-link" onClick={applyFilters}>Try again</button></div>}
      {loading ? (
        <div className="empty-state"><p>Loading products…</p></div>
      ) : products.length > 0 ? (
        <section className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </section>
      ) : (
        <div className="empty-state"><span className="empty-icon">⌕</span><h3>No products found</h3><p>Try changing your search or filters.</p></div>
      )}
    </div>
  );
}
