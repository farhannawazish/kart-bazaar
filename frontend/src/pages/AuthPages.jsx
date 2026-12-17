import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getApiErrorMessage } from '../services/api.js';

function AuthFrame({ children, title, subtitle }) {
  return (
    <main className="auth-page">
      <Link to="/" className="brand auth-brand"><span className="brand-mark">K</span><span>KartBazaar</span></Link>
      <section className="auth-card">
        <span className="auth-symbol">K</span>
        <p className="eyebrow">KARTBAZAAR</p>
        <h1>{title}</h1>
        <p className="muted auth-subtitle">{subtitle}</p>
        {children}
      </section>
      <p className="auth-footer">India's Everyday Online Store</p>
    </main>
  );
}

export function LoginPage({ onLogin, role = 'customer' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin({ email, password }, role);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not sign in.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFrame
      title={role === 'admin' ? 'Admin sign in' : 'Welcome back'}
      subtitle={role === 'admin' ? 'Sign in with your provisioned administrator account.' : 'Sign in to pick up where you left off.'}
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email address<input type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Password<input type="password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary button-wide" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
      {role === 'admin' ? (
        <p className="auth-switch"><Link to="/login">Customer sign in</Link><br />Admin accounts must be provisioned by a system administrator.</p>
      ) : (
        <>
          <p className="auth-switch">New to KartBazaar? <Link to="/register">Create an account</Link></p>
          <p className="auth-switch"><Link to="/admin/login">Administrator sign in</Link></p>
        </>
      )}
    </AuthFrame>
  );
}

export function RegisterPage({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onRegister({ name, email, password });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not create your account.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFrame title="Create your account" subtitle="Join us for the little things that make a day.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Shashwat" required /></label>
        <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" minLength="8" required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary button-wide" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      <p className="auth-switch"><Link to="/admin/login">Administrator sign in</Link></p>
    </AuthFrame>
  );
}
