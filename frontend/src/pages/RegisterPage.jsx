import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
    setLoading(true);
    try {
      await register(form);
      showToast('Account created! Welcome to Happy Times 🎂');
      navigate('/');
    } catch (err) {
      const errors = err.response?.data;
      const msg = errors ? Object.values(errors).flat().join(' ') : 'Registration failed';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--rose-50) 0%, var(--amber-50) 100%)', paddingTop: '70px', paddingBottom: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 480, padding: '0 1rem' }}>
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '2.5rem', boxShadow: 'var(--shadow-xl)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🧁</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--brown-700)', marginBottom: '0.5rem' }}>Create Account</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Join Happy Times and start ordering!</p>
          </div>

          <form id="register-form" onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
              <div className="form-group">
                <label>First Name</label>
                <input id="first-name-input" type="text" className="form-input" value={form.first_name} onChange={set('first_name')} placeholder="Priya" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input id="last-name-input" type="text" className="form-input" value={form.last_name} onChange={set('last_name')} placeholder="Sharma" />
              </div>
            </div>
            <div className="form-group">
              <label>Username *</label>
              <input id="username-input" type="text" className="form-input" value={form.username} onChange={set('username')} placeholder="priya123" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input id="email-input" type="email" className="form-input" value={form.email} onChange={set('email')} placeholder="priya@example.com" />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input id="reg-password-input" type="password" className="form-input" value={form.password} onChange={set('password')} placeholder="Min 6 characters" required />
            </div>
            <button id="register-submit-btn" type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', marginTop: '0.5rem' }}>
              {loading ? '⏳ Creating Account...' : '🎉 Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" id="goto-login-link" style={{ color: 'var(--rose-600)', fontWeight: 600, textDecoration: 'underline' }}>Sign in</Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          form div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
