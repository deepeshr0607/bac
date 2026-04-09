import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required.';
    if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    try {
      await login({ email: email.trim(), password });
      navigate('/home');
    } catch (err) {
      setErrors({ general: err.message || 'Invalid email or password' });
    }
  };

  return (
    <div className="auth-split">
      <div className="auth-panel auth-panel-left">
        <div className="auth-panel-overlay" />
        <div className="auth-panel-content">
          <div className="auth-logo"><span className="logo-icon">◆</span> BrickBase</div>
          <p className="auth-tagline">Welcome back</p>
          <p className="auth-panel-text">Sign in to continue managing your projects and properties.</p>
        </div>
      </div>
      <motion.div className="auth-panel auth-panel-form" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <div className="auth-card">
          <div className="auth-logo-mobile" style={{ marginBottom: 16 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '1.4rem', fontWeight: 700, color: 'var(--navy)' }}>
              <span className="logo-icon">◆</span> BrickBase
            </Link>
          </div>
          <h1 className="auth-heading">Sign In</h1>
          <p className="auth-subheading">Enter your credentials to access your account</p>

          <button className="btn-auth btn-auth-google" disabled>
            <svg className="auth-google-icon" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>

          <div className="auth-divider">or</div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {errors.general && <div style={{ padding: '10px 14px', background: 'rgba(231,76,60,.08)', border: '1px solid rgba(231,76,60,.3)', borderRadius: 8, color: '#c0392b', fontSize: 13, marginBottom: 12 }}>{errors.general}</div>}
            <div className="auth-field">
              <label htmlFor="login-email">Email</label>
              <input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className={errors.email ? 'error' : ''} />
              <span className="auth-error">{errors.email || ''}</span>
            </div>
            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-password-wrap">
                <input id="login-password" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className={errors.password ? 'error' : ''} />
                <button type="button" className="auth-toggle-password" onClick={() => setShowPw(!showPw)}>
                  <span className="auth-eye">{showPw ? 'Hide' : 'Show'}</span>
                </button>
              </div>
              <span className="auth-error">{errors.password || ''}</span>
            </div>
            <div className="auth-row">
              <label className="auth-checkbox"><input type="checkbox" /> Remember me</label>
              <a href="#" className="auth-link">Forgot password?</a>
            </div>
            <button type="submit" className="btn-auth btn-auth-primary">Sign In</button>
          </form>
          <p className="auth-switch">Don't have an account? <Link to="/signup" className="auth-link-cta">Sign Up</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
