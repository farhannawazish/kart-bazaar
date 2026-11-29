import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { dummyProducts, marketplaceCategories } from '../data/dummyProducts.js';

export default function ProductsPage({ products, loading, error, onSearch, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [appliedFilters, setAppliedFilters] = useState({ search: '', category: '', minPrice: '', maxPrice: '' });

  const matchingSamples = dummyProducts.filter((product) => {
    const searchText = appliedFilters.search.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchText)
      || product.category.toLowerCase().includes(searchText);
    const matchesCategory = !appliedFilters.category || product.category === appliedFilters.category;
    const matchesMinPrice = !appliedFilters.minPrice || product.price >= Number(appliedFilters.minPrice);
    const matchesMaxPrice = !appliedFilters.maxPrice || product.price <= Number(appliedFilters.maxPrice);
    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });
  const liveNames = new Set(products.map((product) => product.name.toLowerCase()));
  const visibleProducts = [
    ...matchingSamples.filter((product) => !liveNames.has(product.name.toLowerCase())),
    ...products,
  ];

  function applyFilters(event) {
    event.preventDefault();
    const filters = {
      search,
      category: category === 'All' ? '' : category,
      minPrice,
      maxPrice,
    };
    setAppliedFilters(filters);
    onSearch(filters);
  }

  return (
    <div className="page-wrap">
      <section className="welcome-banner shop-banner">
        <div>
          <p className="eyebrow">INDIA'S EVERYDAY ONLINE STORE</p>
          <h1>Everything you need, all in one place.</h1>
          <p className="muted">Discover everyday favourites across electronics, fashion, home and more.</p>
        </div>
        <span className="banner-art" aria-hidden="true">✦</span>
      </section>

      <section className="section-heading">
        <div><p className="eyebrow">SHOP BY CATEGORY</p><h2>Popular picks for you</h2></div>
        <span className="muted">{visibleProducts.length} products</span>
      </section>

      {/* Filter the sample catalog locally and send the same filters to the live catalog. */}
      <form className="filter-bar" aria-label="Product filters" onSubmit={applyFilters}>
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          {marketplaceCategories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Min price" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} /></label>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Max price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></label>
        <button className="button button-primary button-small" disabled={loading}>{loading ? 'Loading…' : 'Apply'}</button>
      </form>

      {error && <div className="api-error" role="alert"><span>{error} Showing sample listings while the live catalog is unavailable.</span><button className="panel-link" type="button" onClick={(event) => applyFilters(event)}>Try again</button></div>}
      {loading && <p className="catalog-status" role="status">Loading live products…</p>}
      {visibleProducts.length > 0 ? (
        <section className="product-grid">
          {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </section>
      ) : (
        <div className="empty-state"><span className="empty-icon">⌕</span><h3>No products found</h3><p>Try changing your search or filters.</p></div>
      )}
    </div>
  );
}
