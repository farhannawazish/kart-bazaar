import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductsPage({ products, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All categories');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const categories = ['All categories', ...new Set(products.map((product) => product.category))];

  // Filter the local product list as the customer changes the form.
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All categories' || product.category === category;
    const matchesMin = minPrice === '' || product.price >= Number(minPrice);
    const matchesMax = maxPrice === '' || product.price <= Number(maxPrice);
    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  }), [products, search, category, minPrice, maxPrice]);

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
        <span className="muted">{filteredProducts.length} products</span>
      </section>

      {/* Search and price fields make the mock catalog easy to explore. */}
      <section className="filter-bar" aria-label="Product filters">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Min price" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} /></label>
        <label className="price-input"><span>₹</span><input type="number" min="0" placeholder="Max price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></label>
      </section>

      {/* Product cards link to details and add items to the shared cart state. */}
      {filteredProducts.length > 0 ? (
        <section className="product-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </section>
      ) : (
        <div className="empty-state"><span className="empty-icon">⌕</span><h3>No products found</h3><p>Try changing your search or filters.</p></div>
      )}
    </div>
  );
}
