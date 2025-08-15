import './LoginModal.css';
import LoginForm from './LoginForm';

export default function LoginModal({ open, onClose }) {
  if (!open) return null;
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };
  return (
    <div className="login-modal-backdrop" onClick={handleBackdropClick} role="dialog" aria-modal="true" aria-label="Login dialog">
      <div className="login-modal-panel">
        <button className="login-modal-close" aria-label="Close login" onClick={onClose}>×</button>
        <LoginForm onSuccess={onClose} />
        <p className="login-modal-note">Demo credentials.</p>
      </div>
    </div>
  );
}
