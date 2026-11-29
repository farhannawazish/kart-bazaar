import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import AppShell from './components/AppShell.jsx';
import { initialOrders, initialProducts } from './data/mockData.js';
import AdminPage from './pages/AdminPage.jsx';
import { LoginPage, RegisterPage, VerifyOtpPage } from './pages/AuthPages.jsx';
import CartPage from './pages/CartPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import ProductDetailsPage from './pages/ProductDetailsPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';

export default function App() {
  const navigate = useNavigate();
  // Keep the small demo state in the browser so it survives a page refresh.
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('copper-user') || 'null'));
  const [pendingAuth, setPendingAuth] = useState(null);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('copper-products') || 'null') || initialProducts);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('copper-cart') || '[]'));
  const [orders, setOrders] = useState(initialOrders);

  useEffect(() => {
    if (user) localStorage.setItem('copper-user', JSON.stringify(user));
    else localStorage.removeItem('copper-user');
  }, [user]);
  useEffect(() => localStorage.setItem('copper-products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('copper-cart', JSON.stringify(cart)), [cart]);

  function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock < 1) return;
    setCart((items) => {
      const currentItem = items.find((item) => item.productId === productId);
      if (currentItem) {
        return items.map((item) => item.productId === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item);
      }
      return [...items, { productId, quantity: 1 }];
    });
  }

  function changeQuantity(productId, quantity) {
    if (quantity < 1) {
      setCart((items) => items.filter((item) => item.productId !== productId));
      return;
    }
    const product = products.find((item) => item.id === productId);
    setCart((items) => items.map((item) => item.productId === productId
      ? { ...item, quantity: Math.min(quantity, product?.stock || quantity) }
      : item));
  }

  function requestOtp(details) {
    setPendingAuth(details);
    navigate('/verify-otp');
  }

  function verifyOtp() {
    const nextUser = pendingAuth || { email: 'shashwat@example.com', name: 'Shashwat', role: 'customer' };
    setUser({ ...nextUser, name: nextUser.name || 'Shashwat' });
    setPendingAuth(null);
  }

  function logout() {
    setUser(null);
    navigate('/');
  }

  function checkout() {
    if (cart.length === 0) return;
    const items = cart.map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    }).filter(Boolean);
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const total = subtotal + (subtotal >= 1000 ? 0 : 79);
    setOrders((current) => [{
      id: String(Math.max(1084, ...current.map((order) => Number(order.id) || 0)) + 1),
      customer: user?.name || 'Shashwat',
      items: items.map((item) => item.product.name).join(', '),
      amount: total,
      status: 'Pending',
      date: 'Today',
    }, ...current]);
    setCart([]);
    navigate('/orders');
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Routes>
      <Route element={<AppShell user={user} cartCount={cartCount} onLogout={logout} />}>
        <Route path="/" element={<ProductsPage products={products} onAdd={addToCart} />} />
        <Route path="/products/:productId" element={<ProductDetailsPage products={products} onAdd={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} products={products} onChangeQuantity={changeQuantity} onRemove={(id) => setCart((items) => items.filter((item) => item.productId !== id))} onCheckout={checkout} />} />
        <Route path="/orders" element={<OrdersPage orders={orders} />} />
        <Route path="/admin" element={user?.role === 'admin'
          ? <AdminPage products={products} setProducts={setProducts} orders={orders} />
          : <Navigate to="/login" replace />} />
      </Route>
      <Route path="/login" element={<LoginPage onRequestOtp={requestOtp} />} />
      <Route path="/register" element={<RegisterPage onRequestOtp={requestOtp} />} />
      <Route path="/verify-otp" element={pendingAuth
        ? <VerifyOtpPage pendingAuth={pendingAuth} onVerify={verifyOtp} />
        : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
