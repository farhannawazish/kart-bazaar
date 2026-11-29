import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Topbar({ user, cartCount, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const crumbs = location.pathname.startsWith('/admin')
    ? ['Home', 'Dashboard']
    : location.pathname === '/orders'
      ? ['Home', 'My orders']
      : location.pathname === '/cart'
        ? ['Home', 'Shopping cart']
        : location.pathname.startsWith('/products/')
          ? ['Shop', 'Product details']
          : ['Home', 'Shop'];

  return (
    <header className="topbar">
      <Link to="/" className="brand" aria-label="KartBazaar home">
        <span className="brand-mark">K</span>
        <span>KartBazaar</span>
      </Link>
      <div className="breadcrumbs">
        <span>{crumbs[0]}</span><span className="crumb-slash">/</span><strong>{crumbs[1]}</strong>
      </div>
      <div className="top-actions">
        <Link className="icon-button cart-top-button" to="/cart" aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
          <span aria-hidden="true">▣</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>
        <button className="icon-button notification-button" aria-label="Notifications">♧</button>
        <button
          className="user-menu"
          onClick={() => (user ? onLogout() : navigate('/login'))}
          title={user ? 'Sign out' : 'Sign in'}
        >
          <span className="avatar small-avatar">{user?.name?.charAt(0) || '?'}</span>
          <span className="user-label">
            <strong>{user?.name || 'Sign in'}</strong>
            <small>{user?.role || 'Account'}{user ? ' · Sign out' : ''}</small>
          </span>
          <span className="menu-caret">⌄</span>
        </button>
      </div>
    </header>
  );
}
