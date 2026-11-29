import { Link, useParams } from 'react-router-dom';
import { formatPrice } from '../data/mockData.js';

export default function ProductDetailsPage({ products, onAdd }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <div className="empty-state"><h2>Product not found</h2><Link className="text-link" to="/">Back to shop</Link></div>;
  }

  return (
    <div className="page-wrap">
      <Link to="/" className="back-link">← Back to shop</Link>
      <section className="detail-card">
        <div className="detail-image-wrap"><img src={product.imageUrl} alt={product.name} className="detail-image" /></div>
        <div className="detail-info">
          <span className="product-category detail-category">{product.category}</span>
          <div className="product-rating"><span>★</span> {product.rating || '4.8'} <span className="rating-muted">· 24 reviews</span></div>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <p className={product.stock > 0 ? 'stock-copy' : 'stock-copy out-of-stock'}>
            {product.stock > 0 ? `✓ In stock · ${product.stock} available` : 'Currently out of stock'}
          </p>
          <button className="button button-primary button-wide" onClick={() => onAdd(product.id)} disabled={product.stock < 1}>
            Add to shopping cart
          </button>
          <p className="delivery-note">Free delivery on orders over ₹1,000</p>
        </div>
      </section>
    </div>
  );
}
