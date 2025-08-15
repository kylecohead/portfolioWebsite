import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './LoginForm.css';

export default function LoginForm({ onSuccess }) {
  const { login, error } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setLocalError(null);
    const ok = login(username.trim(), password);
    if (!ok) {
      setLocalError('Invalid username or password');
    } else if (onSuccess) {
      onSuccess();
    }
    setSubmitting(false);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} aria-label="Login form">
      <h3 className="login-title">User Login</h3>
      <label className="login-label">
        <span>Username</span>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
      </label>
      <label className="login-label">
        <span>Password</span>
        <input
          type="password"
            value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
      </label>
      {(localError || error) && <div className="login-error" role="alert">{localError || error}</div>}
      <button type="submit" className="login-submit" disabled={submitting}>
        {submitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
