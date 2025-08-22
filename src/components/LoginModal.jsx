import './LoginModal.css';
import LoginForm from './LoginForm';

export default function LoginModal({ open, onClose }) {
  // Don't render anything if modal should be closed
  if (!open) return null;
  
  /**
   * Handle clicks on backdrop (dark overlay behind the modal)
   * Closes modal only if user clicks directly on backdrop,
   * not on the modal content itself
   */
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };
  
  return (
    // Modal backdrop
    <div 
      className="login-modal-backdrop" 
      onClick={handleBackdropClick} 
      role="dialog" 
      aria-modal="true" 
      aria-label="Login dialog"
    >
      {/* Main modal panel containing the actual content */}
      <div className="login-modal-panel">
        {/* Close button (X) in top corner of modal */}
        <button 
          className="login-modal-close" 
          aria-label="Close login" 
          onClick={onClose}
        >
          ×
        </button>
        
        {/* actual login form component */}
        <LoginForm onSuccess={onClose} />
        
        {/* demo users message */}
        <p className="login-modal-note">Demo credentials.</p>
      </div>
    </div>
  );
}
