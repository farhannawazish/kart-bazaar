import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AuthFrame({ children, title, subtitle }) {
  return (
    <main className="auth-page">
      <Link to="/" className="brand auth-brand"><span className="brand-mark">C</span><span>Copper</span></Link>
      <section className="auth-card">
        <span className="auth-symbol">C</span>
        <p className="eyebrow">WELCOME TO COPPER</p>
        <h1>{title}</h1>
        <p className="muted auth-subtitle">{subtitle}</p>
        {children}
      </section>
      <p className="auth-footer">Thoughtfully chosen. Always Copper.</p>
    </main>
  );
}

export function LoginPage({ onRequestOtp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');

  function handleSubmit(event) {
    event.preventDefault();
    onRequestOtp({ email, role, name: email.split('@')[0] || 'Shashwat' });
  }

  return (
    <AuthFrame title="Welcome back" subtitle="Sign in to pick up where you left off.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email address<input type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Password<input type="password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        <label>Demo account type<select value={role} onChange={(event) => setRole(event.target.value)}><option value="customer">Customer</option><option value="admin">Admin</option></select></label>
        <button className="button button-primary button-wide">Continue</button>
      </form>
      <p className="auth-switch">New to Copper? <Link to="/register">Create an account</Link></p>
      <p className="demo-hint">Demo mode: enter any email and password to continue.</p>
    </AuthFrame>
  );
}

export function RegisterPage({ onRequestOtp }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onRequestOtp({ email, role: 'customer', name });
  }

  return (
    <AuthFrame title="Create your account" subtitle="Join us for the little things that make a day.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Shashwat" required /></label>
        <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" minLength="6" required /></label>
        <button className="button button-primary button-wide">Create account</button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthFrame>
  );
}

export function VerifyOtpPage({ pendingAuth, onVerify }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError('Enter all six digits to continue.');
      return;
    }
    onVerify();
    navigate(pendingAuth?.role === 'admin' ? '/admin' : '/');
  }

  return (
    <AuthFrame title="Check your inbox" subtitle={`We sent a 6-digit verification code to ${pendingAuth?.email || 'your email address'}.`}>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>6-digit verification code
          <input className="otp-input" inputMode="numeric" autoComplete="one-time-code" maxLength="6" pattern="[0-9]{6}" placeholder="000000" value={code} onChange={(event) => { setCode(event.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }} required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="button button-primary button-wide">Verify and continue</button>
      </form>
      <p className="demo-hint">Demo mode: any 6-digit code will work.</p>
      <p className="auth-switch"><Link to="/login">← Back to sign in</Link></p>
    </AuthFrame>
  );
}
