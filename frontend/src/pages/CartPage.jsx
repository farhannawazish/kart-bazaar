import { Link } from 'react-router-dom';
import { formatPrice } from '../data/mockData.js';

export default function CartPage({ cart, products, onChangeQuantity, onRemove, onCheckout }) {
  const items = cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId),
  })).filter((item) => item.product);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="page-wrap">
      <section className="page-title"><div><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div><span className="muted">{items.length} {items.length === 1 ? 'item' : 'items'}</span></section>
      {items.length === 0 ? (
        <div className="empty-state"><span className="empty-icon">▣</span><h2>Your cart is waiting</h2><p>Find something lovely to bring home.</p><Link className="button button-primary" to="/">Explore the shop</Link></div>
      ) : (
        <div className="cart-layout">
          <section className="cart-list">
            {items.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <img src={product.imageUrl} alt={product.name} />
                <div className="cart-item-main">
                  <span className="eyebrow">{product.category}</span>
                  <Link to={`/products/${product.id}`} className="cart-product-name">{product.name}</Link>
                  <strong>{formatPrice(product.price)}</strong>
                  <button className="remove-button" onClick={() => onRemove(product.id)}>Remove</button>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                  <button onClick={() => onChangeQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">−</button>
                  <span>{quantity}</span>
                  <button onClick={() => onChangeQuantity(product.id, quantity + 1)} aria-label="Increase quantity">+</button>
                </div>
              </article>
            ))}
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="summary-row"><span>Delivery</span><strong>{subtotal >= 1000 ? 'Free' : formatPrice(79)}</strong></div>
            <div className="summary-row summary-total"><span>Total</span><strong>{formatPrice(subtotal + (subtotal >= 1000 ? 0 : 79))}</strong></div>
            <button className="button button-primary button-wide" onClick={onCheckout}>Place demo order</button>
            <p className="muted tiny-copy">Demo checkout only — no payment is collected.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
