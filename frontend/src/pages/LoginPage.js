import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import Loader from '../components/Loader';

const DEMO_CREDENTIALS = [
  { label: '👑 Admin', username: 'admin', password: 'password', color: '#7C3AED' },
  { label: '👤 Employee', username: 'john', password: 'password', color: '#0EA5E9' },
];

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filledRole, setFilledRole] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await login(username, password);
      const user = response.data;
      localStorage.setItem('user', JSON.stringify(user));

      // UX Principle: Feedback and Redirect
      if (user.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (cred) => {
    setUsername(cred.username);
    setPassword(cred.password);
    setFilledRole(cred.label);
    setError('');
  };

  return (
    <div style={{ maxWidth: '420px', margin: '4rem auto' }} className="card">
      <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
        Sign In to TaskFlow
      </h2>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
        Use a demo account to get started instantly
      </p>

      {/* Quick-fill demo credential buttons */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          Quick Fill Demo Credentials
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {DEMO_CREDENTIALS.map((cred) => (
            <button
              key={cred.label}
              type="button"
              onClick={() => fillCredentials(cred)}
              style={{
                flex: 1,
                padding: '0.6rem 0.75rem',
                borderRadius: '8px',
                border: `2px solid ${filledRole === cred.label ? cred.color : '#e2e8f0'}`,
                background: filledRole === cred.label ? cred.color + '15' : '#f8fafc',
                color: cred.color,
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
              }}
            >
              {cred.label}
              <span style={{ fontSize: '0.7rem', opacity: 0.7, fontWeight: 400 }}>
                ({cred.username})
              </span>
            </button>
          ))}
        </div>
        {filledRole && (
          <p style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '0.4rem', textAlign: 'center' }}>
            ✓ {filledRole} credentials filled — click Login below
          </p>
        )}
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
        {error && (
          <div style={{ background: '#FEE2E2', color: '#B91C1C', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setFilledRole(null); }}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setFilledRole(null); }}
              required
            />
          </div>

          {loading ? <Loader /> : (
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }}>
              Login
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
