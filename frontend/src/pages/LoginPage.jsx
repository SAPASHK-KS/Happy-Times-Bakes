import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.username, form.password);
      showToast('Welcome back! 🎂');
      navigate('/');
    } catch {
      showToast('Invalid username or password', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--rose-50) 0%, var(--amber-50) 100%)', paddingTop: '70px' }}>
      <div style={{ width: '100%', maxWidth: 440, padding: '0 1rem' }}>
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '2.5rem', boxShadow: 'var(--shadow-xl)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎂</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--brown-700)', marginBottom: '0.5rem' }}>Welcome Back</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sign in to your Happy Times account</p>
          </div>

          <form id="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input id="username-input" type="text" className="form-input" value={form.username} onChange={set('username')} placeholder="Enter your username" required autoFocus />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input id="password-input" type="password" className="form-input" value={form.password} onChange={set('password')} placeholder="Enter your password" required />
            </div>
            <button id="login-submit-btn" type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', marginTop: '0.5rem' }}>
              {loading ? '⏳ Signing in...' : '🔑 Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" id="goto-register-link" style={{ color: 'var(--rose-600)', fontWeight: 600, textDecoration: 'underline' }}>
              Create one
            </Link>
          </div>

          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--cream)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            Demo: <strong>customer</strong> / <strong>customer123</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
