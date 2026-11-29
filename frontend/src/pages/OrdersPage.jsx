import StatusBadge from '../components/StatusBadge.jsx';
import { formatPrice } from '../data/mockData.js';

export default function OrdersPage({ orders }) {
  return (
    <div className="page-wrap">
      <section className="page-title"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>My orders</h1></div><span className="muted">A little history of your good finds.</span></section>
      {orders.length === 0 ? (
        <div className="empty-state"><span className="empty-icon">▤</span><h2>No orders just yet</h2><p>Your placed orders will show up here.</p></div>
      ) : (
        <section className="orders-list">
          {orders.map((order) => (
            <article className="customer-order-card" key={order.id}>
              <div className="customer-order-top">
                <div><span className="eyebrow">ORDER #{order.id}</span><p>{order.date}</p></div>
                <StatusBadge status={order.status} />
              </div>
              <div className="customer-order-bottom">
                <span>{order.items}</span>
                <strong>{formatPrice(order.amount)}</strong>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
